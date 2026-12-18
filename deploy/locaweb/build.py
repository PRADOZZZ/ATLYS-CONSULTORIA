import fnmatch
import json
import os
import shutil
import sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
OUT = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, "dist-locaweb"))
CONFIGS = os.path.join(OUT, "..", "web-configs")

SKIP_DIRS = {".git", ".github", "deploy", "tests", "integracoes", "node_modules", os.path.basename(OUT)}
SKIP_PATHS = {"assets/img/institutional/originals"}
SKIP_FILES = {"_headers", "vercel.json", ".vercelignore", ".gitignore", ".gitattributes"}


def skipped_file(rel):
    name = os.path.basename(rel)
    if name in SKIP_FILES:
        return True
    if fnmatch.fnmatch(name, "*.md"):
        return True
    if fnmatch.fnmatch(name, "*.txt") and name != "robots.txt":
        return True
    return False


def copy_site():
    if os.path.exists(OUT):
        shutil.rmtree(OUT)
    for base, dirs, files in os.walk(ROOT):
        rel_base = os.path.relpath(base, ROOT).replace(os.sep, "/")
        rel_base = "" if rel_base == "." else rel_base
        dirs[:] = [d for d in dirs if d not in SKIP_DIRS and (rel_base + "/" + d).lstrip("/") not in SKIP_PATHS]
        for f in files:
            rel = (rel_base + "/" + f).lstrip("/")
            if skipped_file(rel):
                continue
            dst = os.path.join(OUT, rel)
            os.makedirs(os.path.dirname(dst), exist_ok=True)
            shutil.copy2(os.path.join(base, f), dst)


def esc(value):
    return value.replace("&", "&amp;").replace('"', "&quot;").replace("<", "&lt;")


def web_config(headers, redirects, error_mode):
    rewrite = ""
    if redirects:
        rewrite = """    <rewrite>
      <rules>
        <rule name="https" stopProcessing="true">
          <match url="(.*)" />
          <conditions>
            <add input="{HTTPS}" pattern="^OFF$" />
            <add input="{HTTP_X_FORWARDED_PROTO}" pattern="^https$" negate="true" />
            <add input="{HTTP_X_ARR_SSL}" pattern=".+" negate="true" />
          </conditions>
          <action type="Redirect" url="https://atlysconsultoria.com.br/{R:1}" redirectType="Permanent" />
        </rule>
        <rule name="www" stopProcessing="true">
          <match url="(.*)" />
          <conditions>
            <add input="{HTTP_HOST}" pattern="^www\\." />
          </conditions>
          <action type="Redirect" url="https://atlysconsultoria.com.br/{R:1}" redirectType="Permanent" />
        </rule>
        <rule name="cookies" stopProcessing="true">
          <match url="^politica-de-cookies\\.html$" />
          <action type="Redirect" url="https://atlysconsultoria.com.br/politica-de-navegacao.html" redirectType="Permanent" />
        </rule>
        <rule name="health" stopProcessing="true">
          <match url="^health/?$" />
          <action type="Rewrite" url="health.json" />
        </rule>
      </rules>
    </rewrite>
"""
    if error_mode == "file":
        error = '      <error statusCode="404" path="404.html" responseMode="File" />\n'
    else:
        error = '      <error statusCode="404" path="/404.html" responseMode="ExecuteURL" />\n'
    custom = "".join('        <add name="%s" value="%s" />\n' % (k, esc(v)) for k, v in headers.items())
    cache = lambda mode: (
        '<clientCache cacheControlMode="DisableCache" />' if mode == 0
        else '<clientCache cacheControlMode="UseMaxAge" cacheControlMaxAge="%d.00:00:00" />' % mode
    )
    location = lambda path, inner: (
        '  <location path="%s">\n    <system.webServer>\n      %s\n    </system.webServer>\n  </location>\n' % (path, inner)
    )
    return (
        '<?xml version="1.0" encoding="UTF-8"?>\n<configuration>\n  <system.webServer>\n'
        '    <defaultDocument enabled="true">\n      <files>\n        <clear />\n        <add value="index.html" />\n      </files>\n    </defaultDocument>\n'
        '    <directoryBrowse enabled="false" />\n'
        '    <httpErrors errorMode="Custom" existingResponse="Replace">\n      <remove statusCode="404" subStatusCode="-1" />\n' + error + '    </httpErrors>\n'
        + rewrite +
        '    <staticContent>\n'
        '      <remove fileExtension=".webp" />\n      <mimeMap fileExtension=".webp" mimeType="image/webp" />\n'
        '      <remove fileExtension=".woff2" />\n      <mimeMap fileExtension=".woff2" mimeType="font/woff2" />\n'
        '      <remove fileExtension=".webmanifest" />\n      <mimeMap fileExtension=".webmanifest" mimeType="application/manifest+json" />\n'
        '      <remove fileExtension=".svg" />\n      <mimeMap fileExtension=".svg" mimeType="image/svg+xml" />\n'
        '      <remove fileExtension=".json" />\n      <mimeMap fileExtension=".json" mimeType="application/json" />\n'
        '      ' + cache(0) + '\n'
        '    </staticContent>\n'
        '    <httpProtocol>\n      <customHeaders>\n        <remove name="X-Powered-By" />\n' + custom + '      </customHeaders>\n    </httpProtocol>\n'
        '  </system.webServer>\n'
        + location("assets/css", "<staticContent>" + cache(1) + "</staticContent>")
        + location("assets/js", "<staticContent>" + cache(1) + "</staticContent>")
        + location("assets/img", "<staticContent>" + cache(30) + "</staticContent>")
        + location("assets/fonts", "<staticContent>" + cache(30) + "</staticContent>")
        + location("sw.js", '<httpProtocol><customHeaders><add name="Service-Worker-Allowed" value="/" /></customHeaders></httpProtocol>')
        + "</configuration>\n"
    )


def minimal_config():
    return (
        '<?xml version="1.0" encoding="UTF-8"?>\n<configuration>\n  <system.webServer>\n'
        '    <staticContent>\n'
        '      <remove fileExtension=".webp" />\n      <mimeMap fileExtension=".webp" mimeType="image/webp" />\n'
        '      <remove fileExtension=".woff2" />\n      <mimeMap fileExtension=".woff2" mimeType="font/woff2" />\n'
        '      <remove fileExtension=".webmanifest" />\n      <mimeMap fileExtension=".webmanifest" mimeType="application/manifest+json" />\n'
        '    </staticContent>\n  </system.webServer>\n</configuration>\n'
    )


def main():
    copy_site()
    with open(os.path.join(ROOT, "vercel.json"), encoding="utf-8") as fh:
        vercel = json.load(fh)
    headers = {}
    for block in vercel.get("headers", []):
        if block.get("source") == "/(.*)":
            headers = {h["key"]: h["value"] for h in block["headers"]}
    os.makedirs(CONFIGS, exist_ok=True)
    variants = [
        ("1-completo", web_config(headers, True, "file")),
        ("2-sem-redirecionamento", web_config(headers, False, "file")),
        ("3-erro-classico", web_config(headers, False, "url")),
        ("4-minimo", minimal_config()),
    ]
    for name, text in variants:
        with open(os.path.join(CONFIGS, name + ".config"), "w", encoding="utf-8", newline="\r\n") as fh:
            fh.write(text)
    print(OUT)


if __name__ == "__main__":
    main()
