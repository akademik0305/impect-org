// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite"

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
		adminEmail: process.env.ADMIN_EMAIL,
		adminPassword: process.env.ADMIN_PASSWORD,
		sessionSecret: process.env.SESSION_SECRET,
	},

	vite: {
		plugins: [tailwindcss()],
	},
	css: ["~/assets/css/main.css"],
})