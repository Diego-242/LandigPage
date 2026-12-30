#!/usr/bin/env bash
# Arranca Pluto en el puerto 1234. Codespaces deja ese puerto en privado: sólo entra el dueño de la cuenta.
if curl -s -o /dev/null http://localhost:1234/ping; then
  echo "Pluto ya está abierto. Mira la pestaña Puertos, fila 1234."
  exit 0
fi
echo "Abriendo Pluto. Si no se abre solo: pestaña Puertos, fila 1234, icono del globo."
exec julia -e 'using Pluto; Pluto.run(host="0.0.0.0", port=1234, launch_browser=false, require_secret_for_access=false, require_secret_for_open_links=false)'
