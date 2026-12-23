import { KeyboardEvent, MouseEvent } from "react";
import { Carousel } from "react-responsive-carousel";
import { isDesktop } from "react-device-detect";
import { HiArrowNarrowLeft, HiArrowNarrowRight } from "react-icons/hi";
import Image from "next/image";

import style from "./styles.module.scss";
import { ProjectImageLightbox } from "./ProjectImageLightbox";
import { ProjectCarouselImage, useProjectCarousel } from "./useProjectCarousel";

type IProjectCarousel = {
	gallery: ProjectCarouselImage[];
};

type ProjectCarouselSlideProps = {
	image: ProjectCarouselImage;
	className: string;
	onOpen: (image: ProjectCarouselImage) => void;
};

function ProjectCarouselSlide({
	image,
	className,
	onOpen,
}: ProjectCarouselSlideProps) {
	function handleClick() {
		onOpen(image);
	}

	function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
		if (event.key !== "Enter" && event.key !== " ") return;
		event.preventDefault();
		handleClick();
	}

	return (
		<div
			className={className}
			role="button"
			tabIndex={0}
			onClick={handleClick}
			onKeyDown={handleKeyDown}
		>
			<Image
				src={image.src}
				alt={image.alt || "Imagem do projeto"}
				layout="responsive"
				priority
				width={100}
				height={100}
			/>
		</div>
	);
}

export function ProjectCarousel({ gallery }: IProjectCarousel) {
	const {
		currentImage,
		hasProjectGalleryImages,
		isLightboxOpen,
		handleOpenLightbox,
		handleCloseLightbox,
	} = useProjectCarousel(gallery);

	function renderNextArrow(clickHandler: () => void) {
		return (
			<button
				className={style.nextImageArrowContainer}
				type="button"
				onClick={clickHandler}
				aria-label="Próxima imagem"
			>
				<HiArrowNarrowRight />
			</button>
		);
	}

	function renderPreviousArrow(clickHandler: () => void) {
		return (
			<button
				className={style.previousImageArrowContainer}
				type="button"
				onClick={clickHandler}
				aria-label="Imagem anterior"
			>
				<HiArrowNarrowLeft />
			</button>
		);
	}

	function renderIndicator(
		clickHandler: (event: MouseEvent<Element> | KeyboardEvent<Element>) => void,
		isSelected: boolean,
		index: number
	) {
		return (
			<li>
				<button
					className={style.dot}
					onClick={clickHandler}
					data-selected={String(isSelected)}
					type="button"
					aria-label={`Indicador ${index}`}
				/>
			</li>
		);
	}

	if (!hasProjectGalleryImages) {
		return (
			<>
				<Carousel
					showThumbs={false}
					showStatus={false}
					showIndicators={false}
					showArrows={false}
					useKeyboardArrows
					className={style.carouselContainer}
				>
					{gallery.map((image) => (
						<ProjectCarouselSlide
							key={image.id}
							image={image}
							className={style.carouselShowOnlyCoverContainer}
							onOpen={handleOpenLightbox}
						/>
					))}
				</Carousel>
				{isLightboxOpen && currentImage && (
					<ProjectImageLightbox
						image={currentImage}
						onClose={handleCloseLightbox}
					/>
				)}
			</>
		);
	}

	return (
		<>
			<Carousel
				centerMode={isDesktop}
				centerSlidePercentage={70}
				autoPlay={false}
				infiniteLoop={isDesktop}
				showThumbs={false}
				showArrows
				showStatus={false}
				showIndicators
				useKeyboardArrows
				className={`${style.carouselContainer} ${style.carouselWithControls} ${
					isDesktop ? style.carouselCentered : ""
				}`}
				renderArrowNext={renderNextArrow}
				renderArrowPrev={renderPreviousArrow}
				renderIndicator={renderIndicator}
			>
				{gallery.map((image) => (
					<ProjectCarouselSlide
						key={image.id}
						image={image}
						className={style.carouselImagesContainer}
						onOpen={handleOpenLightbox}
					/>
				))}
			</Carousel>
			{isLightboxOpen && currentImage && (
				<ProjectImageLightbox
					image={currentImage}
					onClose={handleCloseLightbox}
				/>
			)}
		</>
	);
}
