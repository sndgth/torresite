// See https://svelte.dev/docs/kit/types#app.d.ts
declare global {
	namespace App {}
}

declare module '*?raw' {
	const content: string;
	export default content;
}

export {};
