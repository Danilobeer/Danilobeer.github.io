#!/usr/bin/env python3
"""
DPCorp SyncBridge v1.0.0 — Conector Unificado Drive <-> GitHub Pages <-> Search Console
Arquitetura: Local-First, Zero-Trust e Zero-Cost (Grupo DP)
Autorização: Execução supervisionada pelo proprietário.
"""

import csv
import hashlib
import json
import os
import re
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple


DEFAULT_CONFIG: Dict[str, Any] = {
    "projeto": "DPCorp SyncBridge v1.0.0",
    "holding": "DPCorp — Grupo DP",
    "destino_canonico": {
        "base_url": "https://danilobeer.github.io",
        "super_app_url": "https://danilobeer.github.io/app/",
        "sitemap_url": "https://danilobeer.github.io/sitemap.xml",
        "feed_url": "https://danilobeer.github.io/feed.xml",
        "dominio_proprio_registrado": False,
    },
    "contagens_esperadas": {
        "total_ativos": 31,
        "vitrines_publicas": 29,
        "hubs_internos_zero_trust": 2,
        "consoles_operacionais": 6,
    },
    "regras_governanca": {
        "expor_cnpj_publicamente": False,
        "expor_chaves_ou_segredos": False,
        "separacao_editorial": "RBCTC (Diamond Open Access, CC-BY 4.0) independente de Look Beer®",
    },
}

INSTITUCIONAL_ROTAS = [
    "/",
    "/sobre",
    "/solucoes",
    "/engenharia",
    "/status",
    "/contato",
    "/privacidade",
    "/termos",
    "/app/",
    "/sitemap.xml",
    "/feed.xml",
    "/robots.txt",
    "/manifest.webmanifest",
    "/sw.js",
    "/data/assets-public.json",
    "/data/assets-registry.json",
]

CONSOLES_INTERNOS = [
    "/admin/",
    "/hub/sentinel.html",
    "/modulos/escalaflow/",
    "/modulos/girosync/",
    "/modulos/fiscal-margem/",
    "/modulos/omnidesk/",
    "/modulos/cloudcomm/",
    "/modulos/brewlab/",
]

CNPJ_REGEX = re.compile(r"\b\d{2}\.\d{3}\.\d{3}/\d{4}-\d{2}\b")
SECRET_PATTERNS = [
    re.compile(r"AIzaSy[0-9A-Za-z\-_]{20,}"),
    re.compile(r"ghp_[0-9A-Za-z]{20,}"),
    re.compile(r"sk-[0-9A-Za-z]{20,}"),
]


def montar_drive_se_colab() -> List[Path]:
    try:
        from google.colab import drive  # type: ignore
        if not Path("/content/drive/MyDrive").exists():
            drive.mount("/content/drive", force_remount=False)
    except Exception:
        pass

    candidatos = [
        Path("/content/drive/MyDrive"),
        Path("/content/drive/Shareddrives"),
        Path("."),
    ]
    return [p for p in candidatos if p.exists()]


def localizar_diretorio(nome: str, bases: List[Path]) -> Optional[Path]:
    for base in bases:
        for encontrado in base.rglob(nome):
            if encontrado.is_dir():
                return encontrado
    return None


def sha256_arquivo(caminho: Path) -> str:
    h = hashlib.sha256()
    with caminho.open("rb") as f:
        for bloco in iter(lambda: f.read(65536), b""):
            h.update(bloco)
    return h.hexdigest()


def auditar_governanca_texto(texto: str, origem: str) -> List[str]:
    alertas: List[str] = []
    if CNPJ_REGEX.search(texto):
        alertas.append(f"[GOVERNANÇA] Possível CNPJ detectado em {origem}")
    for pat in SECRET_PATTERNS:
        if pat.search(texto):
            alertas.append(f"[SEGURANÇA] Possível chave/token detectado em {origem}")
    if "dpcorp-portal.web.app" in texto:
        alertas.append(f"[DOMÍNIO] Referência legada web.app encontrada em {origem}")
    return alertas


def coletar_inventario_drive(bases: List[Path]) -> Dict[str, Any]:
    pasta_portal = localizar_diretorio("public", bases)
    pasta_seo = localizar_diretorio("DPCorp_Google_Sites_e_Indexacao_v1", bases)
    pasta_sb = localizar_diretorio("DPCorp_SyncBridge_v1", bases)

    arquivos_indexados: List[Dict[str, Any]] = []
    alertas_governanca: List[str] = []

    for label, pasta in [("portal_public", pasta_portal), ("sites_seo", pasta_seo), ("syncbridge", pasta_sb)]:
        if not pasta:
            continue
        for item in sorted(pasta.rglob("*")):
            if not item.is_file():
                continue
            rel = str(item.relative_to(pasta))
            stat = item.stat()
            digest = sha256_arquivo(item)
            arquivos_indexados.append({
                "origem": label,
                "caminho_relativo": rel,
                "tamanho_bytes": stat.st_size,
                "modificado_utc": datetime.fromtimestamp(stat.st_mtime, tz=timezone.utc).isoformat(),
                "sha256": digest,
            })
            if item.suffix.lower() in {".html", ".js", ".json", ".md", ".xml", ".txt", ".csv"} and stat.st_size < 2_000_000:
                conteudo = item.read_text(encoding="utf-8", errors="replace")
                alertas_governanca.extend(auditar_governanca_texto(conteudo, f"{label}/{rel}"))

    catalogo_ativos: List[Dict[str, Any]] = []
    if pasta_seo and (pasta_seo / "dpcorp_catalogo_sites_seo.json").exists():
        dados = json.loads((pasta_seo / "dpcorp_catalogo_sites_seo.json").read_text(encoding="utf-8"))
        catalogo_ativos = dados.get("ativos_publicos", [])
    elif pasta_portal and (pasta_portal / "data" / "assets-public.json").exists():
        dados = json.loads((pasta_portal / "data" / "assets-public.json").read_text(encoding="utf-8"))
        for a in dados.get("assets", []):
            catalogo_ativos.append({
                "codigo": f"#{a.get('id', '')}",
                "nome": a.get("name", ""),
                "categoria": a.get("category", ""),
                "versao": a.get("version", ""),
                "url": f"https://danilobeer.github.io{a.get('route', '')}",
            })

    return {
        "pastas": {
            "portal_public": str(pasta_portal) if pasta_portal else None,
            "sites_seo": str(pasta_seo) if pasta_seo else None,
            "syncbridge": str(pasta_sb) if pasta_sb else None,
        },
        "total_arquivos_drive": len(arquivos_indexados),
        "arquivos": arquivos_indexados,
        "catalogo_ativos": catalogo_ativos,
        "alertas_governanca": alertas_governanca,
    }


def verificar_http(url: str, timeout: int = 15) -> Tuple[int, str, str]:
    req = urllib.request.Request(url, headers={"User-Agent": "DPCorp-SyncBridge/1.0"})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            body = resp.read().decode("utf-8", errors="replace")
            return resp.status, body, ""
    except urllib.error.HTTPError as e:
        return e.code, "", str(e)
    except Exception as e:
        return 0, "", str(e)


def auditar_github_pages(base_url: str, catalogo_ativos: List[Dict[str, Any]]) -> Dict[str, Any]:
    rotas_projetos = [
        item["url"].replace(base_url, "")
        for item in catalogo_ativos
        if item.get("url", "").startswith(base_url)
    ]
    todas_rotas = list(dict.fromkeys(INSTITUCIONAL_ROTAS + CONSOLES_INTERNOS + rotas_projetos))

    resultados: List[Dict[str, Any]] = []
    alertas_remotos: List[str] = []
    sitemap_urls: List[str] = []

    for rota in todas_rotas:
        url = base_url.rstrip("/") + rota
        status, body, erro = verificar_http(url)
        ok = status == 200
        if ok:
            alertas_remotos.extend(auditar_governanca_texto(body, rota))
            if rota == "/sitemap.xml":
                try:
                    root = ET.fromstring(body)
                    ns = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}
                    sitemap_urls = [el.text.strip() for el in root.findall(".//sm:loc", ns) if el.text]
                except Exception as xe:
                    alertas_remotos.append(f"[XML] Erro ao interpretar sitemap.xml: {xe}")
            elif rota == "/feed.xml":
                try:
                    ET.fromstring(body)
                except Exception as xe:
                    alertas_remotos.append(f"[XML] Erro ao interpretar feed.xml: {xe}")
            elif rota.endswith(".json") or rota.endswith(".webmanifest"):
                try:
                    json.loads(body)
                except Exception as je:
                    alertas_remotos.append(f"[JSON] Erro ao interpretar {rota}: {je}")

        resultados.append({
            "rota": rota,
            "url": url,
            "http_status": status,
            "ok": ok,
            "erro": erro,
            "bytes": len(body.encode("utf-8")) if body else 0,
        })

    faltando_no_sitemap = [
        item["url"]
        for item in catalogo_ativos
        if sitemap_urls and item.get("url") not in sitemap_urls
    ]

    return {
        "base_url": base_url,
        "total_verificadas": len(resultados),
        "total_ok": sum(1 for r in resultados if r["ok"]),
        "total_falhas": sum(1 for r in resultados if not r["ok"]),
        "urls_no_sitemap": len(sitemap_urls),
        "faltando_no_sitemap": faltando_no_sitemap,
        "alertas_remotos": alertas_remotos,
        "rotas": resultados,
    }


def gerar_fila_indexacao(auditoria_web: Dict[str, Any], catalogo_ativos: List[Dict[str, Any]]) -> List[Dict[str, str]]:
    prioridade_alta = [
        ("Institucional", "https://danilobeer.github.io/"),
        ("Institucional", "https://danilobeer.github.io/sobre"),
        ("Institucional", "https://danilobeer.github.io/solucoes"),
        ("Institucional", "https://danilobeer.github.io/engenharia"),
        ("Institucional", "https://danilobeer.github.io/status"),
        ("Super App PWA", "https://danilobeer.github.io/app/"),
        ("Sitemap", "https://danilobeer.github.io/sitemap.xml"),
    ]
    status_por_url = {r["url"]: r["http_status"] for r in auditoria_web.get("rotas", [])}
    fila: List[Dict[str, str]] = []

    for grupo, url in prioridade_alta:
        st = status_por_url.get(url, 0)
        fila.append({
            "prioridade": "P1 - Alta",
            "grupo": grupo,
            "url": url,
            "http_status": str(st),
            "acao_gsc": "Inspecionar URL e solicitar indexação" if st == 200 else "Corrigir rota antes de indexar",
        })

    for item in catalogo_ativos:
        url = item.get("url", "")
        st = status_por_url.get(url, 0)
        fila.append({
            "prioridade": "P2 - Portfólio",
            "grupo": item.get("categoria", "Projeto"),
            "url": url,
            "http_status": str(st),
            "acao_gsc": "Coberto pelo sitemap.xml (inspecionar se atualizado)" if st == 200 else "Verificar deploy da rota",
        })
    return fila


def executar_syncbridge(diretorio_saida: Optional[Path] = None) -> Dict[str, Any]:
    bases = montar_drive_se_colab()
    inv_drive = coletar_inventario_drive(bases)
    base_url = DEFAULT_CONFIG["destino_canonico"]["base_url"]
    auditoria_web = auditar_github_pages(base_url, inv_drive["catalogo_ativos"])
    fila_gsc = gerar_fila_indexacao(auditoria_web, inv_drive["catalogo_ativos"])

    pasta_destino = diretorio_saida
    if pasta_destino is None and inv_drive["pastas"]["syncbridge"]:
        pasta_destino = Path(inv_drive["pastas"]["syncbridge"])
    if pasta_destino is None:
        pasta_destino = Path(".")
    pasta_destino.mkdir(parents=True, exist_ok=True)

    relatorio = {
        "projeto": DEFAULT_CONFIG["projeto"],
        "gerado_em_utc": datetime.now(timezone.utc).isoformat(),
        "governanca": DEFAULT_CONFIG["regras_governanca"],
        "resumo": {
            "arquivos_drive_auditados": inv_drive["total_arquivos_drive"],
            "ativos_catalogo": len(inv_drive["catalogo_ativos"]),
            "rotas_web_verificadas": auditoria_web["total_verificadas"],
            "rotas_web_ok": auditoria_web["total_ok"],
            "rotas_web_falhas": auditoria_web["total_falhas"],
            "urls_no_sitemap": auditoria_web["urls_no_sitemap"],
            "alertas_governanca_drive": len(inv_drive["alertas_governanca"]),
            "alertas_governanca_web": len(auditoria_web["alertas_remotos"]),
        },
        "pastas_detectadas": inv_drive["pastas"],
        "alertas_drive": inv_drive["alertas_governanca"],
        "alertas_web": auditoria_web["alertas_remotos"],
        "faltando_no_sitemap": auditoria_web["faltando_no_sitemap"],
        "rotas": auditoria_web["rotas"],
    }

    (pasta_destino / "syncbridge_relatorio_auditoria.json").write_text(
        json.dumps(relatorio, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    (pasta_destino / "syncbridge_manifesto_drive.json").write_text(
        json.dumps(inv_drive["arquivos"], ensure_ascii=False, indent=2), encoding="utf-8"
    )

    with (pasta_destino / "syncbridge_fila_indexacao_gsc.csv").open("w", encoding="utf-8", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=["prioridade", "grupo", "url", "http_status", "acao_gsc"])
        writer.writeheader()
        writer.writerows(fila_gsc)

    print("=== DPCORP SYNCBRIDGE v1.0.0 — RELATÓRIO CONSOLIDADO ===")
    for k, v in relatorio["resumo"].items():
        print(f" - {k}: {v}")
    print(f"Saídas salvas em: {pasta_destino.resolve()}")
    return relatorio


if __name__ == "__main__":
    executar_syncbridge()
