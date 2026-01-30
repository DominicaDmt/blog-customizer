import { useState, useRef } from 'react';
import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { Select } from 'src/ui/select';
import { RadioGroup } from 'src/ui/radio-group';
import { Separator } from 'src/ui/separator';
import {
	fontFamilyOptions,
	fontColors,
	backgroundColors,
	contentWidthArr,
	fontSizeOptions,
	defaultArticleState,
	ArticleStateType,
	OptionType,
} from 'src/constants/articleProps';
import { useOutsideClickClose } from 'src/ui/select/hooks/useOutsideClickClose';
import styles from './ArticleParamsForm.module.scss';

type ArticleParamsFormProps = {
	isOpen: boolean;
	onClose: () => void;
	onApply: (settings: ArticleStateType) => void;
	onReset: () => void;
	currentSettings: ArticleStateType;
};

export const ArticleParamsForm = ({
	isOpen,
	onClose,
	onApply,
	onReset,
	currentSettings,
}: ArticleParamsFormProps) => {
	const [formState, setFormState] = useState<ArticleStateType>(currentSettings);
	const sidebarRef = useRef<HTMLDivElement>(null);

	useOutsideClickClose({
		isOpen,
		rootRef: sidebarRef as React.RefObject<HTMLDivElement>,
		onClose: () => {
			if (isOpen) onClose();
		},
		onChange: (newValue) => {
			if (!newValue && isOpen) onClose();
		},
	});

	const handleFormChange = (key: keyof ArticleStateType, value: OptionType) => {
		setFormState((prev) => ({
			...prev,
			[key]: value,
		}));
	};

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		onApply(formState);
	};

	const handleReset = () => {
		setFormState(defaultArticleState);
		onReset();
	};

	// Обновление формы при изменении currentSettings
	useState(() => {
		setFormState(currentSettings);
	});

	return (
		<>
			<ArrowButton isOpen={isOpen} onClick={onClose} />
			<div
				ref={sidebarRef}
				className={`${styles.container} ${
					isOpen ? styles.container_open : ''
				}`}>
				<form className={styles.form} onSubmit={handleSubmit}>
					<h2
						style={{
							fontSize: '31px',
							fontWeight: 800,
							textTransform: 'uppercase',
							marginBottom: '50px',
							textAlign: 'center',
							fontFamily: 'Open Sans, sans-serif',
						}}>
						Задайте параметры
					</h2>

					{/* Шрифт */}
					<div style={{ marginBottom: '40px' }}>
						<Select
							selected={formState.fontFamilyOption}
							options={fontFamilyOptions}
							onChange={(option) =>
								handleFormChange('fontFamilyOption', option)
							}
							title='шрифт'
						/>
					</div>

					<Separator />

					{/* Размер шрифта */}
					<div style={{ margin: '40px 0' }}>
						<RadioGroup
							name='fontSize'
							options={fontSizeOptions}
							selected={formState.fontSizeOption}
							onChange={(option) => handleFormChange('fontSizeOption', option)}
							title='размер шрифта'
						/>
					</div>

					<Separator />

					{/* Цвет шрифта */}
					<div style={{ margin: '40px 0' }}>
						<Select
							selected={formState.fontColor}
							options={fontColors}
							onChange={(option) => handleFormChange('fontColor', option)}
							title='цвет шрифта'
						/>
					</div>

					<Separator />

					{/* Цвет фона */}
					<div style={{ margin: '40px 0' }}>
						<Select
							selected={formState.backgroundColor}
							options={backgroundColors}
							onChange={(option) => handleFormChange('backgroundColor', option)}
							title='цвет фона'
						/>
					</div>

					<Separator />

					{/* Ширина контента - ИЗМЕНЕНО НА Select */}
					<div style={{ margin: '40px 0' }}>
						<Select
							selected={formState.contentWidth}
							options={contentWidthArr}
							onChange={(option) => handleFormChange('contentWidth', option)}
							title='ширина контента'
						/>
					</div>

					<div className={styles.bottomContainer}>
						<Button
							title='Сбросить'
							htmlType='button'
							type='clear'
							onClick={handleReset}
						/>
						<Button title='Применить' htmlType='submit' type='apply' />
					</div>
				</form>
			</div>
		</>
	);
};
