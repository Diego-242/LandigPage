# Ubuntu con git y terminal, más el Julia de la imagen oficial
FROM julia:1.12 AS jl
FROM mcr.microsoft.com/devcontainers/base:ubuntu-24.04
COPY --from=jl /usr/local/julia /usr/local/julia
ENV PATH="/usr/local/julia/bin:${PATH}"
