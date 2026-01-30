import { useState, CSSProperties } from 'react';
import { Article } from './components/article/Article';
import { ArticleParamsForm } from './components/article-params-form/ArticleParamsForm';
import {
	defaultArticleState,
	ArticleStateType,
} from './constants/articleProps';

import './styles/index.scss';
import styles from './styles/index.module.scss';

export const App = () => {
	const [isFormOpen, setIsFormOpen] = useState(false);
	const [articleSettings, setArticleSettings] =
		useState<ArticleStateType>(defaultArticleState);

	const handleApply = (settings: ArticleStateType) => {
		setArticleSettings(settings);
		setIsFormOpen(false);
	};

	const handleReset = () => {
		setArticleSettings(defaultArticleState);
		setIsFormOpen(false);
	};

	const handleToggleForm = () => {
		setIsFormOpen(!isFormOpen);
	};

	return (
		<main
			className={styles.main}
			style={
				{
					'--font-family': articleSettings.fontFamilyOption.value,
					'--font-size': articleSettings.fontSizeOption.value,
					'--font-color': articleSettings.fontColor.value,
					'--container-width': articleSettings.contentWidth.value,
					'--bg-color': articleSettings.backgroundColor.value,
				} as CSSProperties
			}>
			<ArticleParamsForm
				isOpen={isFormOpen}
				onClose={handleToggleForm}
				onApply={handleApply}
				onReset={handleReset}
				currentSettings={articleSettings}
			/>
			<Article />
		</main>
	);
};
