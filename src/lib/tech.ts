export const techLinks = {
	Bun: { icon: 'bun.svg', href: 'https://bun.sh/' },
	Java: { icon: 'java.svg', href: 'https://dev.java/' },
	Linux: { icon: 'linux.svg', href: 'https://www.linux.org/' },
	Pi: { icon: 'pi.svg', href: 'https://pi.dev/' },
	Rust: { icon: 'rust.svg', href: 'https://www.rust-lang.org/' },
	TypeScript: { icon: 'typescript.svg', href: 'https://www.typescriptlang.org/' }
};

export type Technology = keyof typeof techLinks;

export function isTechnology(name: string): name is Technology {
	return Object.hasOwn(techLinks, name);
}
