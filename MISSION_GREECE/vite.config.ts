import {defineConfig} from 'vite';
export default defineConfig({resolve:{alias:[{find:'@designcodeio/threeui/style.css',replacement:new URL('./src/shaders/threeui.css',import.meta.url).pathname},{find:'@designcodeio/threeui',replacement:new URL('./src/shaders/uplink-loader/UplinkLoader.tsx',import.meta.url).pathname}]}});
