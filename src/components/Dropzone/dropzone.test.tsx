import { afterEach, beforeEach, expect, rstest, test } from '@koslibs/builder/rstest';
import { PlusIcon } from '@koslibs/icons';
import { act, createRef } from 'react';
import { createRoot, type Root } from 'react-dom/client';

import { Dropzone, type DropzoneProps } from '.';

import styles from './index.module.css';

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
    Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
    container = document.createElement('div');
    document.body.append(container);
    root = createRoot(container);
});

afterEach(() => {
    act(() => root.unmount());
    container.remove();
});

function render(props: DropzoneProps = {}) {
    const ref = createRef<HTMLDivElement>();

    act(() => root.render(<Dropzone ref={ref} {...props} />));

    return {
        zone: ref.current!,
        input: container.querySelector<HTMLInputElement>('input[type=file]')!,
        button: container.querySelector('button')!,
    };
}

function select(input: HTMLInputElement, files: File[]) {
    Object.defineProperty(input, 'files', { configurable: true, value: files });
    act(() => input.dispatchEvent(new Event('change', { bubbles: true })));
}

function drag(target: Element, type: string, dataTransfer: Partial<DataTransfer>) {
    const event = new Event(type, { bubbles: true, cancelable: true });

    Object.assign(event, { dataTransfer });
    act(() => target.dispatchEvent(event));

    return event;
}

function transfer(...files: File[]) {
    return { types: ['Files'], files: files as unknown as FileList };
}

const small = new File(['abc'], 'first.TXT');
const large = new File(['abcd'], 'archive.csv', { type: 'text/csv' });
const binary = new File(['exe'], 'report.exe', { type: 'application/octet-stream' });

test('one file picker opens per click, focus stays on the button and native props are forwarded', () => {
    const { zone, input, button } = render({
        dataTestId: 'upload',
        accept: '.txt,.csv',
        className: 'extra',
        Icon: PlusIcon,
        buttonText: 'Открыть',
    });
    const handleClick = rstest.fn();

    input.addEventListener('click', handleClick);
    expect(zone.dataset.testId).toBe('upload');
    expect(zone.classList.contains('extra')).toBe(true);
    expect(input.accept).toBe('.txt,.csv');
    expect(input.multiple).toBe(true);
    expect(input.hidden).toBe(true);
    expect(button.type).toBe('button');
    expect(button.textContent).toBe('Открыть');

    act(() => zone.click());
    expect(document.activeElement).toBe(button);
    expect(handleClick).toHaveBeenCalledTimes(1);

    act(() => button.click());
    expect(handleClick).toHaveBeenCalledTimes(2);
});

test('picker and drop pass every file unchanged and in order, even with native filters', () => {
    const handleFiles = rstest.fn();
    const { zone, input } = render({ accept: '.txt', multiple: false, onFiles: handleFiles });
    const files = [binary, small, large];

    expect(input.accept).toBe('.txt');
    expect(input.multiple).toBe(false);
    select(input, files);
    expect(drag(zone, 'drop', transfer(...files)).defaultPrevented).toBe(true);
    expect(handleFiles).toHaveBeenCalledTimes(2);

    for (const [batch] of handleFiles.mock.calls) {
        expect(batch).toHaveLength(files.length);
        expect(batch[0]).toBe(binary);
        expect(batch[1]).toBe(small);
        expect(batch[2]).toBe(large);
    }

    expect(zone.classList.contains(styles.default)).toBe(true);
});

test('only the application sets or clears the error, including on cancel and repeat selection', () => {
    const handleFiles = rstest.fn();
    const props = { hint: 'Только TXT', onFiles: handleFiles };
    const { zone, input } = render({ ...props, error: 'Ошибка приложения' });

    select(input, []);
    expect(handleFiles).not.toHaveBeenCalled();
    expect(zone.textContent).toContain('Ошибка приложения');
    select(input, [small]);
    expect(input.value).toBe('');
    expect(zone.textContent).toContain('Ошибка приложения');

    render(props);
    expect(zone.textContent).toContain('Только TXT');
    select(input, [small]);
    expect(handleFiles.mock.calls).toEqual([[[small]], [[small]]]);
});

test('without getDragError any file drag is active and leaving restores the external error', () => {
    const { zone, button } = render({ error: 'Повторите выбор', accept: '.txt', multiple: false });
    const data = transfer(binary, large);

    expect(drag(zone, 'dragenter', data).defaultPrevented).toBe(true);
    expect(zone.classList.contains(styles['drag-active'])).toBe(true);
    drag(button, 'dragenter', data);
    drag(zone, 'dragleave', data);
    expect(zone.textContent).toContain('Отпустите файлы');
    drag(button, 'dragleave', data);
    expect(zone.textContent).toContain('Повторите выбор');
    expect(zone.classList.contains(styles.error)).toBe(true);
});

test('drag preview uses the application message and never filters the final drop', () => {
    const handleFiles = rstest.fn();
    const getDragError = rstest.fn((data: DataTransfer) =>
        data.items?.length > 1 ? 'Можно добавить один файл' : undefined
    );
    const { zone } = render({ getDragError, onFiles: handleFiles, error: 'Ошибка выбора' });
    const data = {
        types: ['Files'],
        items: [
            { kind: 'file', type: '' },
            { kind: 'file', type: '' },
        ] as unknown as DataTransferItemList,
    };

    drag(zone, 'dragenter', data);
    expect(getDragError).toHaveBeenCalledWith(data);
    expect(zone.classList.contains(styles['drag-reject'])).toBe(true);
    expect(zone.textContent).toContain('Можно добавить один файл');
    expect(handleFiles).not.toHaveBeenCalled();

    drag(zone, 'dragover', transfer(small));
    expect(zone.classList.contains(styles['drag-active'])).toBe(true);
    expect(zone.textContent).not.toContain('Можно добавить один файл');
    drag(zone, 'dragover', data);
    expect(zone.textContent).toContain('Можно добавить один файл');
    drag(zone, 'drop', transfer(small, large));
    expect(handleFiles).toHaveBeenCalledWith([small, large]);
    expect(getDragError).toHaveBeenCalledTimes(3);
    expect(zone.textContent).toContain('Ошибка выбора');
});

test('a null drag result allows preview and leaving clears the rejection', () => {
    const getDragError = rstest.fn().mockReturnValueOnce('Запрещено').mockReturnValue(null);
    const { zone } = render({ getDragError });

    drag(zone, 'dragenter', transfer(binary));
    expect(zone.textContent).toContain('Запрещено');
    drag(zone, 'dragleave', transfer(binary));
    expect(zone.classList.contains(styles.default)).toBe(true);
    drag(zone, 'dragenter', transfer(binary));
    expect(zone.classList.contains(styles['drag-active'])).toBe(true);
});

test('text, links and empty drops do not trigger file callbacks', () => {
    const handleFiles = rstest.fn();
    const getDragError = rstest.fn();
    const { zone } = render({ onFiles: handleFiles, getDragError });
    const text = { types: ['text/plain', 'text/uri-list'] };

    expect(drag(zone, 'dragover', text).defaultPrevented).toBe(false);
    expect(drag(zone, 'drop', text).defaultPrevented).toBe(false);
    expect(getDragError).not.toHaveBeenCalled();
    drag(zone, 'drop', transfer());
    expect(handleFiles).not.toHaveBeenCalled();
});

test('disabled blocks dialog, preview and file events and cancels any current drag', () => {
    const handleFiles = rstest.fn();
    const getDragError = rstest.fn().mockReturnValue('Отклонено');
    const props = {
        error: 'Ошибка',
        disabledReason: 'Загрузка',
        onFiles: handleFiles,
        getDragError,
    };
    const { zone, input, button } = render(props);
    const handleClick = rstest.fn();

    input.addEventListener('click', handleClick);
    drag(zone, 'dragenter', transfer(small));
    render({ ...props, disabled: true });
    act(() => zone.click());
    act(() => button.click());
    expect(button.disabled).toBe(true);
    expect(input.disabled).toBe(true);
    expect(zone.textContent).toContain('Загрузка');
    expect(handleClick).not.toHaveBeenCalled();
    expect(drag(zone, 'dragover', transfer(small)).defaultPrevented).toBe(true);
    expect(getDragError).toHaveBeenCalledTimes(1);

    render(props);
    expect(zone.textContent).toContain('Ошибка');
    render({ ...props, disabled: true });
    expect(drag(zone, 'drop', transfer(small)).defaultPrevented).toBe(true);
    select(input, [small]);
    expect(handleFiles).not.toHaveBeenCalled();
});
