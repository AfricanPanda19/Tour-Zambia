// Metro bundles the app. It also needs to read the website's shared code
// (../src: destinations, road network, routing, fuel) and images (../public).
const { getDefaultConfig } = require("expo/metro-config");
const path = require("path");

const config = getDefaultConfig(__dirname);
const root = path.resolve(__dirname, "..");
config.watchFolders = [path.join(root, "src"), path.join(root, "public")];
// Files outside this folder (the shared code and photos) still resolve packages from here.
config.resolver.nodeModulesPaths = [path.join(__dirname, "node_modules")];
module.exports = config;
