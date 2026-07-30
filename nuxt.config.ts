// Nuxt application configuration
import tailwindcss from "@tailwindcss/vite"
import { fileURLToPath } from "node:url"

export default defineNuxtConfig({
	app: {
		head: {
			htmlAttrs: { lang: "en" },
		},
	},
	compatibilityDate: "2024-11-01",
	devtools: { enabled: true },
	colorMode: {
		preference: "light",
	},

	ssr: false,

	modules: ["@nuxt/ui"],

	runtimeConfig: {
		adminEmail: '',
		adminPassword: '',
		sessionSecret: '',
	},

	nitro: {
		publicAssets: [
			{
				dir: fileURLToPath(new URL('./assets/images/team', import.meta.url)),
				baseURL: '/team',
			},
		],
	},

	vite: {
		plugins: [tailwindcss()],
	},
	css: ["~/assets/css/main.css"],
})