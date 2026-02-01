module.exports = {
env: {
browser: true,
node: true
},
extends: [
'plugin:vue/vue3-essential',
'eslint:recommended'
],
parser: 'vue-eslint-parser',
parserOptions: {
parser: '@babel/eslint-parser',
requireConfigFile: false, // ✅ THIS LINE FIXES IT
ecmaVersion: 2020,
sourceType: 'module'
}
}
