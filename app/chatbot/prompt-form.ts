export function CreatePromptFormData(
    question: string,
    files: File[]
) {
    const formData = new FormData();
    formData.append("question", question);
    files.forEach((file) => {
        formData.append(`file[]`, file);
    });

    return formData;
}