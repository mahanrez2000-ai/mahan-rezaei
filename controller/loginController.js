import {
    form,
    getInputs,
    showAlert,
    focusInput
} from "../view/loginView.js";

import {
    validate
} from "../model/loginModel.js";

export function init() {

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const inputs = getInputs();

        const result = validate(inputs);

        if (!result.success) {

            showAlert(result.message);

            focusInput(result.input);

            return;

        }

        showAlert("ورود با موفقیت انجام شد.");

        // اگر خواستی فرم ارسال شود
        // form.submit();

    });

}