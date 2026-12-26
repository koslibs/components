import { DropzonePlayground } from './dropzone-playground';

import styles from './examples.module.css';

export function DropzoneNarrow() {
    return (
        <div className={styles.narrow}>
            <DropzonePlayground
                title="Добавьте файлы"
                hint="TXT и CSV в диалоге"
                accept=".txt,.csv"
            />
        </div>
    );
}
