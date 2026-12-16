EXERCÍCIO LESS - EBAC

Estrutura:
- index.html: página original do material de apoio.
- styles.css: CSS compilado para o navegador.
- less/styles.less: arquivo principal que importa os módulos.
- less/variables.less: variáveis e mapa de cores.
- less/base.less: estilos gerais.
- less/header.less: cabeçalho e menu.
- less/products.less: seção e cartões de produtos.
- less/responsive.less: regras responsivas.
- images/: ícones SVG fornecidos no material.

Recursos LESS utilizados:
1. Variáveis: cores, fonte, largura máxima e espaçamentos.
2. Divisão de arquivos: estilos separados em módulos e importados por styles.less.
3. Escaping: ~"..." nas expressões repeat() do grid para manter a expressão CSS literal.
4. Mapas: @colors guarda as cores e seus valores são acessados com @colors[nome].

Para gerar novamente o CSS a partir do LESS, com o LESS instalado:
    lessc less/styles.less styles.css

O index.html aponta para styles.css, pois navegadores não interpretam LESS diretamente.
