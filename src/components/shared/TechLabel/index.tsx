import { memo } from "react";

import styles from "./styles.module.scss";

interface TechLabelProps {
	name: string;
	size?: "sm" | "md";
}

function TechLabelWithoutMemo({ name, size = "md" }: TechLabelProps) {
	return (
		<span className={styles.label} data-size={size}>
			{name}
		</span>
	);
}

export const TechLabel = memo(TechLabelWithoutMemo);

interface TechLabelListProps {
	technologies: string[];
	size?: "sm" | "md";
}

function TechLabelListWithoutMemo({
	technologies,
	size = "md",
}: TechLabelListProps) {
	if (!technologies.length) {
		return null;
	}

	return (
		<ul className={styles.list}>
			{technologies.map((technology) => (
				<li key={technology}>
					<TechLabel name={technology} size={size} />
				</li>
			))}
		</ul>
	);
}

export const TechLabelList = memo(TechLabelListWithoutMemo);
