import { useState } from 'react';

import { TypographyText } from '../../Typography/text';

import { Dropzone, type DropzoneProps } from '..';

import styles from './examples.module.css';

export function DropzonePlayground({ onFiles, ...props }: DropzoneProps) {
    const [names, setNames] = useState<string[]>([]);

    const handleFiles = (files: File[]) => {
        setNames(files.map((file) => file.name));
        onFiles?.(files);
    };

    return (
        <div className={styles.playground}>
            <Dropzone {...props} onFiles={handleFiles} />
            {names.length > 0 && (
                <TypographyText tag="p" size={13} color="secondary">
                    Последний выбор ({names.length}) — {names.join(', ')}
                </TypographyText>
            )}
        </div>
    );
}
