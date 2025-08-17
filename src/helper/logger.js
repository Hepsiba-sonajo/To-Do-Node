const logger = require('pino')

module.exports = logger({
    formatters: {
        bindings: (bindings) => {
            return {};
        },
        level: (label) => {
            return { level: label.toUpperCase() };
        },
    },
});