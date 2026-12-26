import {
    forwardRef,
    useEffect,
    useRef,
    useState,
    type ChangeEvent,
    type DragEvent,
    type MouseEvent,
} from 'react';

import { DropzoneView, type DropzoneContent } from './dropzone-view';

export type DropzoneProps = DropzoneContent & {
    /** Фильтр системного диалога выбора файлов. */
    accept?: string;
    /** Разрешает выбирать несколько файлов в диалоге. По умолчанию true. */
    multiple?: boolean;
    /** Блокирует выбор и перенос файлов. */
    disabled?: boolean;
    /** Сообщение об ошибке, которым управляет приложение. */
    error?: string;
    /** Все файлы из диалога или переноса в исходном порядке. */
    onFiles?: (files: File[]) => void;
    /** Временная подсказка при переносе. Не влияет на передачу файлов в onFiles. */
    getDragError?: (dataTransfer: DataTransfer) => string | null | undefined;
};

function hasFiles(transfer: DataTransfer) {
    return (
        transfer.types?.includes('Files') ||
        Boolean(transfer.files?.length) ||
        Array.from(transfer.items ?? []).some((item) => item.kind === 'file')
    );
}

export const Dropzone = forwardRef<HTMLDivElement, DropzoneProps>(
    (
        { accept, multiple = true, disabled = false, error, onFiles, getDragError, ...content },
        ref
    ) => {
        const [dragging, setDragging] = useState(false);
        const [dragError, setDragError] = useState<string>();

        const input = useRef<HTMLInputElement>(null);
        const button = useRef<HTMLButtonElement>(null);
        const depth = useRef(0);

        const resetDrag = () => {
            depth.current = 0;
            setDragging(false);
            setDragError(undefined);
        };

        useEffect(() => {
            if (disabled) {
                resetDrag();
            }
        }, [disabled]);

        const idleState = error ? 'error' : 'default';
        const dragState = dragError ? 'drag-reject' : 'drag-active';
        const state = dragging ? dragState : idleState;

        const emitFiles = (files: File[]) => {
            if (!disabled && files.length > 0) {
                onFiles?.(files);
            }
        };

        const handleClick = (event: MouseEvent<HTMLDivElement>) => {
            if (disabled || event.target === input.current) {
                return;
            }

            button.current?.focus({ preventScroll: true });
            input.current?.click();
        };

        const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
            const files = Array.from(event.currentTarget.files ?? []);

            event.currentTarget.value = '';
            emitFiles(files);
        };

        const handleDrag = (event: DragEvent<HTMLDivElement>) => {
            if (!hasFiles(event.dataTransfer)) {
                return;
            }

            event.preventDefault();

            if (disabled) {
                event.dataTransfer.dropEffect = 'none';

                return;
            }

            if (event.type === 'dragenter') {
                depth.current += 1;
            }

            event.dataTransfer.dropEffect = 'copy';
            setDragging(true);
            setDragError(getDragError?.(event.dataTransfer) || undefined);
        };

        const handleDragLeave = () => {
            depth.current = Math.max(0, depth.current - 1);

            if (!depth.current) {
                resetDrag();
            }
        };

        const handleDrop = (event: DragEvent<HTMLDivElement>) => {
            resetDrag();

            if (!hasFiles(event.dataTransfer)) {
                return;
            }

            event.preventDefault();
            emitFiles(Array.from(event.dataTransfer.files ?? []));
        };

        return (
            <DropzoneView
                {...content}
                ref={ref}
                buttonRef={button}
                state={disabled ? 'disabled' : state}
                errorMessage={dragging ? dragError : error}
                onClick={handleClick}
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
            >
                <input
                    ref={input}
                    type="file"
                    hidden
                    accept={accept}
                    multiple={multiple}
                    disabled={disabled}
                    data-test-id={content.dataTestId ? `${content.dataTestId}-input` : undefined}
                    onChange={handleChange}
                />
            </DropzoneView>
        );
    }
);

Dropzone.displayName = 'Dropzone';
