EXERCÍCIO GRUNT - EBAC

Este projeto reutiliza o material preparado no exercício LESS e acrescenta:
- Gruntfile.js: configura as tarefas LESS e Uglify.
- src/js/script.js: arquivo-fonte de JavaScript para ser comprimido.
- package.json: dependências necessárias do Grunt.
- dist/js/: destino do JavaScript comprimido (gerado ao executar a tarefa).

COMO EXECUTAR (na pasta do projeto):
1. Instale o Node.js, caso ainda não esteja instalado.
2. Abra o terminal na pasta do projeto.
3. Execute: npm install
4. Execute: npx grunt

O comando npx grunt executa, nesta ordem:
- less: compila less/styles.less e atualiza styles.css.
- uglify: comprime src/js/script.js e gera dist/js/script.min.js.

Para executar separadamente:
- npx grunt less
- npx grunt uglify

Observação: o material original não trouxe um arquivo JavaScript. Por isso foi
adicionado src/js/script.js como arquivo de exemplo, exclusivamente para que a
tarefa de compressão solicitada possa ser executada.
