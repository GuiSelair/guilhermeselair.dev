import Image from "next/image";
import Link from "next/link";

import { TechLabelList, Badge } from "@components/shared";
import styles from "./styles.module.scss";

interface IProjectCard {
	projectId: string;
	projectImage: string;
	projectName: string;
	projectType: string;
	technologies: string[];
}

export function ProjectCard({
	projectId,
	projectImage,
	projectName,
	projectType,
	technologies,
}: IProjectCard) {
	return (
		<Link href={`/project/${projectId}`}>
			<a className={styles.container}>
				<div className={styles.imageContainer}>
					<Image
						src={projectImage}
						alt={projectName}
						width={375}
						height={190}
						layout="responsive"
						sizes="(max-width: 768px) 100vw, 380px"
						objectFit="cover"
						placeholder="blur"
						blurDataURL={projectImage}
						quality={100}
					/>
				</div>
				<div className={styles.detailContainer}>
					<span>{projectName}</span>
					<Badge text={projectType} size="md" />
				</div>
				<div className={styles.techologiesContainer}>
					<TechLabelList size="sm" technologies={technologies} />
				</div>
			</a>
		</Link>
	);
}
