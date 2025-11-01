export default {
	async fetch(request, env) {
		const inputs = {
			prompt: "transparent background and the cat in the center of picture, color of cat: orange and white, he has a flame out from his mouth, size 1200px * 1200px",
		};

		const response = await env.AI.run(
			"@cf/stabilityai/stable-diffusion-xl-base-1.0",
			inputs,
		);

		return new Response(response, {
			headers: {
				"content-type": "image/png",
			},
		});
	},
} satisfies ExportedHandler<Env>;
