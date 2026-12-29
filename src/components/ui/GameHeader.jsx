import styledDetails from "@/styles/pages/gameDetails.module.css";
import GameNav from "@/components/ui/GameNav.jsx";

// Background, title and tabs shown at the top of every game page.
export const GameHeader = ({game, slug, children}) => (
	<>
		<div
			style={game.background_image ? {backgroundImage: `url(${game.background_image})`} : undefined}
			className={styledDetails.gameDetailsContainer}
		>
		</div>
		<div className={styledDetails.container}>
			{game.website ?
				<a href={game.website} target='_blank' rel="noopener noreferrer"
				   className={styledDetails.gameTitle}>{game.name}</a> :
				<span className={styledDetails.gameTitle}>{game.name}</span>
			}
			<GameNav slug={slug}/>
			{children}
		</div>
	</>
)

export const GameError = () => (
	<div className={styledDetails.container}>
		<p>Could not load this game. Please try again later.</p>
	</div>
)
