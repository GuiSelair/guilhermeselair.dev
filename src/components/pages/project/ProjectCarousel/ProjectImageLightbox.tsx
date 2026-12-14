import { MouseEvent, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { TransformComponent, TransformWrapper } from "react-zoom-pan-pinch";

import style from "./styles.module.scss";
import { ProjectCarouselImage } from "./useProjectCarousel";

type ProjectImageLightboxProps = {
	image: ProjectCarouselImage;
	onClose: () => void;
};

export function ProjectImageLightbox({
	image,
	onClose,
}: ProjectImageLightboxProps) {
	const closeButtonRef = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		const previouslyFocused = document.activeElement;
		closeButtonRef.current?.focus({ preventScroll: true });

		return function restoreFocus() {
			if (!(previouslyFocused instanceof HTMLElement)) return;
			previouslyFocused.focus({ preventScroll: true });
		};
	}, []);

	function handleViewportClick(event: MouseEvent<HTMLDivElement>) {
		if (event.target !== event.currentTarget) return;
		onClose();
	}

	if (typeof document === "undefined") return null;

	return createPortal(
		<div
			className={style.lightbox}
			role="dialog"
			aria-modal="true"
			aria-label="Visualização da imagem"
		>
			<button
				ref={closeButtonRef}
				type="button"
				className={style.lightboxClose}
				onClick={onClose}
				aria-label="Fechar visualização"
			>
				×
			</button>
			<div className={style.lightboxStage}>
				<TransformWrapper
					centerOnInit
					centerZoomedOut
					minScale={1}
					maxScale={4}
					wheel={{ disabled: false }}
					pinch={{ disabled: false }}
				>
					<TransformComponent
						wrapperClass={style.lightboxViewport}
						wrapperStyle={{ width: "100%", height: "100%" }}
						wrapperProps={{ onClick: handleViewportClick }}
					>
						<img
							className={style.lightboxImage}
							src={image.src}
							alt={image.alt || "Imagem do projeto"}
							draggable={false}
						/>
					</TransformComponent>
				</TransformWrapper>
			</div>
		</div>,
		document.body
	);
}
