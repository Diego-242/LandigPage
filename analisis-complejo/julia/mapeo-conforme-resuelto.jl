### A Pluto.jl notebook ###
# v1.0.1

using Markdown
using InteractiveUtils

# ╔═╡ 6513270e-269e-4d37-b2a7-4de452e6b438
using Plots

# ╔═╡ d23f0824-128b-4f33-8c5c-7fd0a6a3a450
default(size=(700,340), legend=false, aspect_ratio=:equal)

# ╔═╡ 9531985d-5d9d-49f8-9818-e811892f902b
md"""
# Mapeo conforme: los cuatro dibujos del taller
La idea es siempre la misma: hacer una malla de puntos `zs`, aplicarle `f` a cada uno y dibujar las dos mallas lado a lado.
"""

# ╔═╡ 36f675cc-81e7-4ef5-a8e2-5d940ed90475
f(z) = z^2

# ╔═╡ 6b0d549b-6f03-475a-9600-a35a099950d8
begin
	xmin = -2; xmax = 2; xN = 5
	ymin = -2; ymax = 2; yN = 5
	xs = range(xmin, stop=xmax, length=xN)
	ys = range(ymin, stop=ymax, length=yN)
end

# ╔═╡ 8d116ece-1738-47d9-bd9c-172411e20b8f
begin
	rmin = .5; rmax = 1; rN = 5
	θmin = 0; θmax = 2*pi; θN = 10
	rs = range(rmin, stop=rmax, length=rN)
	θs = range(θmin, stop=θmax, length=θN)
end

# ╔═╡ 90c192cf-d3ac-44af-8f21-ddb66cad4a26
# mismo inicio y final que r, pero con muchos puntos: sirve para que las curvas salgan suaves
fino(r; N=200) = range(first(r), stop=last(r), length=N)

# ╔═╡ a170b338-3926-4059-b28c-105d1fb17c23
# dibuja la malla zs y su imagen f.(zs). Cada COLUMNA de la matriz es una línea
function dos_planos(zs, f; titulo="")
	ws = f.(zs)
	p1 = plot(real.(zs), imag.(zs), title="plano z", xlabel="x", ylabel="y", color=:dodgerblue)
	p2 = plot(real.(ws), imag.(ws), title="plano w", xlabel="u", ylabel="v", color=:crimson)
	plot(p1, p2, layout=(1,2), plot_title=titulo)
end

# ╔═╡ 0fd630f1-f29d-4da9-953f-48f1a09f76b5
md"## Rectas verticales"

# ╔═╡ 0cb1e29c-658c-4a14-95e6-0af593bd04cf
let
	zs = xs' .+ im * fino(ys)      # columnas: x fijo, y se mueve
	dos_planos(zs, f, titulo="x = constante")
end

# ╔═╡ 8e81973e-0bec-47b0-b898-d190f9ebdacc
md"## Rectas horizontales"

# ╔═╡ 6b4cb242-4a23-4596-a217-beaddbc496cb
let
	zs = fino(xs) .+ im * ys'      # columnas: y fijo, x se mueve
	dos_planos(zs, f, titulo="y = constante")
end

# ╔═╡ 92276658-1e27-41c0-8a6a-63ec24ede6a4
md"## Circunferencias concéntricas"

# ╔═╡ ae97ba94-d0ed-482f-8f6d-05584ef8aa38
let
	zs = rs' .* exp.(im * fino(θs))   # columnas: r fijo, θ se mueve
	dos_planos(zs, f, titulo="r = constante")
end

# ╔═╡ 923a7369-94e3-4f91-9a61-dbe22e44158b
md"## Ejes radiales"

# ╔═╡ 18f135d2-5f55-4203-b018-50c5a38fd547
let
	zs = fino(rs) .* exp.(im * θs')   # columnas: θ fijo, r se mueve
	dos_planos(zs, f, titulo="θ = constante")
end

# ╔═╡ 907a70c3-1012-4037-b64c-e4228c38fb29
md"""
## Verticales y horizontales juntas
Para ver que los ángulos de 90° se conservan, se dibujan las dos familias en la misma figura con `plot!`.
"""

# ╔═╡ 7f150524-34b9-45df-9e77-69b10f4205b4
function malla(f, xs, ys)
	V = xs' .+ im * fino(ys);  H = fino(xs) .+ im * ys'
	p1 = plot(real.(V), imag.(V), color=:dodgerblue, title="plano z")
	plot!(p1, real.(H), imag.(H), color=:seagreen)
	p2 = plot(real.(f.(V)), imag.(f.(V)), color=:dodgerblue, title="plano w")
	plot!(p2, real.(f.(H)), imag.(f.(H)), color=:seagreen)
	plot(p1, p2, layout=(1,2))
end

# ╔═╡ c6f87718-6d76-407e-881e-d162ae2eb154
malla(f, range(0, 1.5, length=7), range(0, 1.5, length=7))

# ╔═╡ ec66a787-95e7-41d1-b731-af10506bf2ef
malla(exp, range(-1, 1, length=7), range(0, pi, length=7))

# ╔═╡ 3f98e277-4cbd-47ad-9c90-a9587403e430
malla(sin, range(-pi/2, pi/2, length=9), range(-1, 1, length=7))

# ╔═╡ c7a2ea20-b2f1-4c94-ae05-319acb5c7427
md"""
## Möbius: del semiplano superior al disco
La misma malla con $w=\frac{az+b}{cz+d}$.
"""

# ╔═╡ 4cdd2055-930d-4eaf-94f4-733f3e7d1bfb
mobius(z; a=1, b=-im, c=1, d=im) = (a*z + b) / (c*z + d)

# ╔═╡ 57ee05cd-e009-42c7-bebf-f20686734721
malla(mobius, range(-10, 10, length=41), range(0, 10, length=21))

# ╔═╡ Cell order:
# ╠═6513270e-269e-4d37-b2a7-4de452e6b438
# ╠═d23f0824-128b-4f33-8c5c-7fd0a6a3a450
# ╟─9531985d-5d9d-49f8-9818-e811892f902b
# ╠═36f675cc-81e7-4ef5-a8e2-5d940ed90475
# ╠═6b0d549b-6f03-475a-9600-a35a099950d8
# ╠═8d116ece-1738-47d9-bd9c-172411e20b8f
# ╠═90c192cf-d3ac-44af-8f21-ddb66cad4a26
# ╠═a170b338-3926-4059-b28c-105d1fb17c23
# ╟─0fd630f1-f29d-4da9-953f-48f1a09f76b5
# ╠═0cb1e29c-658c-4a14-95e6-0af593bd04cf
# ╟─8e81973e-0bec-47b0-b898-d190f9ebdacc
# ╠═6b4cb242-4a23-4596-a217-beaddbc496cb
# ╟─92276658-1e27-41c0-8a6a-63ec24ede6a4
# ╠═ae97ba94-d0ed-482f-8f6d-05584ef8aa38
# ╟─923a7369-94e3-4f91-9a61-dbe22e44158b
# ╠═18f135d2-5f55-4203-b018-50c5a38fd547
# ╟─907a70c3-1012-4037-b64c-e4228c38fb29
# ╠═7f150524-34b9-45df-9e77-69b10f4205b4
# ╠═c6f87718-6d76-407e-881e-d162ae2eb154
# ╠═ec66a787-95e7-41d1-b731-af10506bf2ef
# ╠═3f98e277-4cbd-47ad-9c90-a9587403e430
# ╟─c7a2ea20-b2f1-4c94-ae05-319acb5c7427
# ╠═4cdd2055-930d-4eaf-94f4-733f3e7d1bfb
# ╠═57ee05cd-e009-42c7-bebf-f20686734721
