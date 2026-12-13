import { memo } from "react";

import { TechLabelList } from "@components/shared";

import styles from "./styles.module.scss";

interface TechnologiesWorkedSectionProps {
	technologies: string[];
}

function TechnologiesWorkedSectionWithoutMemo({
	technologies,
}: TechnologiesWorkedSectionProps) {
	if (!technologies.length) {
		return null;
	}

	return (
		<section className={styles.tecnologiasTrabalhadas}>
			<h3>Tecnologias trabalhadas</h3>
			<TechLabelList technologies={technologies} />
		</section>
	);
}

export const TechnologiesWorkedSection = memo(
	TechnologiesWorkedSectionWithoutMemo
);
