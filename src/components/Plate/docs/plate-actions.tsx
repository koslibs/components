import { useState } from 'react';

import { Button } from '../../Button';

import { Plate } from '..';

import styles from './examples.module.css';

export function PlateActions() {
    const [loaded, setLoaded] = useState(false);
    const [details, setDetails] = useState(false);
    const [later, setLater] = useState(false);
    const [rates, setRates] = useState(false);

    const handleRetry = () => {
        setLoaded(!loaded);
    };

    const handleDetails = () => {
        setDetails(!details);
    };

    const handleLater = () => {
        setLater(!later);
        setDetails(false);
    };

    const handleRates = () => {
        setRates(!rates);
    };

    return (
        <div className={styles.actions}>
            <Plate
                view={loaded ? 'positive' : 'negative'}
                title={loaded ? 'Profiles loaded' : "Couldn't load profiles"}
                buttons={
                    <Button size={32} view="secondary" onClick={handleRetry}>
                        {loaded ? 'Reset' : 'Retry'}
                    </Button>
                }
            >
                {loaded
                    ? 'Your profiles are up to date.'
                    : 'Please try again to load your profiles.'}
            </Plate>
            <Plate
                view={later ? 'common' : 'attention'}
                title={later ? 'Проверка отложена' : 'Часть турниров не вошла в расчёт'}
                subAddons={
                    <>
                        {!later && (
                            <Button size={32} view="secondary" onClick={handleDetails}>
                                {details ? 'Скрыть' : 'Подробнее'}
                            </Button>
                        )}
                        <Button size={32} view="transparent" onClick={handleLater}>
                            {later ? 'Вернуться к проверке' : 'Позже'}
                        </Button>
                    </>
                }
            >
                {details
                    ? 'Для восьми турниров отсутствуют сведения о выплатах.'
                    : 'Дополните историю, чтобы увидеть полную финансовую сводку.'}
            </Plate>
            <div className={styles.narrow}>
                <Plate
                    view="negative"
                    title="Не удалось обновить курсы"
                    buttons={
                        <Button size={32} view="secondary" onClick={handleRates}>
                            {rates ? 'Скрыть' : 'Подробнее'}
                        </Button>
                    }
                >
                    Показаны сохранённые значения. Вы можете повторить обновление.
                    {rates && ' Проверьте подключение к интернету и попробуйте ещё раз.'}
                </Plate>
            </div>
        </div>
    );
}
