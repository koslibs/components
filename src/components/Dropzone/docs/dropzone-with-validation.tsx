import { useState } from 'react';

import { Dropzone } from '..';

const limit = 10;
const supportsFile = (file: File) => /\.(txt|csv)$/i.test(file.name);

function getDragError(transfer: DataTransfer) {
    const items = Array.from(transfer.items).filter((item) => item.kind === 'file');

    if (items.length > limit) {
        return 'За один раз можно добавить до 10 файлов';
    }

    if (Array.from(transfer.files).some((file) => !supportsFile(file))) {
        return 'Подходят только файлы TXT и CSV';
    }

    return undefined;
}

export function DropzoneWithValidation() {
    const [title, setTitle] = useState<string>();
    const [error, setError] = useState<string>();

    const handleFiles = (files: File[]) => {
        const accepted: File[] = [];
        const errors: string[] = [];

        for (const file of files) {
            if (!supportsFile(file)) {
                errors.push(`${file.name} — неверный формат`);
            } else if (file.size > 20 * 1024 ** 2) {
                errors.push(`${file.name} — больше 20 МБ`);
            } else if (accepted.length >= limit) {
                errors.push(`${file.name} — превышен лимит в 10 файлов`);
            } else {
                accepted.push(file);
            }
        }

        setTitle(
            accepted.length ? `Добавлено файлов — ${accepted.length} из ${files.length}` : undefined
        );
        setError(errors.join(', '));
    };

    return (
        <Dropzone
            accept=".txt,.csv"
            title={title}
            hint="TXT, CSV · до 20 МБ на файл · до 10 файлов"
            error={error}
            getDragError={getDragError}
            onFiles={handleFiles}
        />
    );
}
