module.exports = function (grunt) {
    // Configura as tarefas do Grunt.
    grunt.initConfig({
        less: {
            development: {
                files: {
                    "styles.css": "less/styles.less"
                }
            }
        },
        uglify: {
            options: {
                mangle: true,
                compress: true
            },
            my_target: {
                files: {
                    "dist/js/script.min.js": ["src/js/script.js"]
                }
            }
        }
    });

    // Carrega os plugins utilizados.
    grunt.loadNpmTasks("grunt-contrib-less");
    grunt.loadNpmTasks("grunt-contrib-uglify");

    // Executa as duas tarefas com um único comando: grunt.
    grunt.registerTask("default", ["less", "uglify"]);
};
