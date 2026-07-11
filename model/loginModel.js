export function validate(inputs) {

    for (let input of inputs) {

        if (input.value.trim() === "") {

            return {
                success: false,
                message: input.previousElementSibling.textContent + " را وارد کنید.",
                input: input
            };

        }

    }

    return {
        success: true
    };

}