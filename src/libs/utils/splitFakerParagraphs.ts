export const splitFakerParagraphs = (string: string) => {
    let data = '';

    if (string) {
        data = string
            .split('\n')
            .map((item) => `<p>${item}</p>`)
            .join('\n');
    }

    return data;
};
