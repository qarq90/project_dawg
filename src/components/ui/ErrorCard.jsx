import styledGlobal from '@/styles/pages/global.module.css';

const ErrorCard = ({type}) => {
	return (
		<div className={styledGlobal.emptyCard} style={{
			background: 'var(--comp-bg-a)',
			color: '#ffffff',
			padding: '2.5rem 20px',
			borderRadius: '8px',
			boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
			textAlign: 'center',
			fontFamily: 'Arial, sans-serif',
			display: 'flex',
			flexDirection: 'column',
			alignItems: 'center',
			justifyContent: 'center'
		}}>
			<p style={{fontSize: '1.5rem', marginBottom: '10px'}}>No {type} Yet</p>
			<p style={{fontSize: '1rem', opacity: '0.7'}}>{type} will appear here. You have yet to add Games to
				this category. </p>
		</div>
	);
};

export default ErrorCard;
