import { SalaryCalculator } from './SalaryCalculator.obfuscated.js';

document.addEventListener('DOMContentLoaded', () => {
    const basicSalaryInput = document.getElementById('basic-salary');
    const startShiftInput = document.getElementById('shift-start');
    const endShiftInput = document.getElementById('shift-end');

    const calculateBtn = document.getElementById('calculate');

    const netSalaryOutput = document.getElementById('net-salary');
    const sssOutput = document.getElementById('sss');
    const philHealthOutput = document.getElementById('philhealth');
    const pagibigOutput = document.getElementById('pagibig');
    const taxOutput = document.getElementById('tax');
    const totalDeductionsOutput = document.getElementById('total-deductions');
    const isAceInput = document.getElementById('is-ace');
    const firstCutoffOutput = document.getElementById('first-cutoff');
    const secondCutoffOutput = document.getElementById('second-cutoff');

    // New outputs for bonuses
    const midBonusOutput = document.getElementById('mid-bonus');
    const nightBonusOutput = document.getElementById('night-bonus');

    calculateBtn.addEventListener('click', () => {
        const basicSalary = parseFloat(basicSalaryInput.value);
        const startShift = parseFloat(startShiftInput.value);
        const endShift = parseFloat(endShiftInput.value);
        const isAce = isAceInput.checked;

        if (basicSalary > 0 && !isNaN(startShift) && !isNaN(endShift)) {
            const calculator = new SalaryCalculator(
                basicSalary,
                startShift,
                endShift,
                isAce
            );

            // Net salary
            const netSalary = calculator.getNetSalary();
            const { firstCutoff, secondCutoff } = calculator.getEveryCutOff();

            // Deductions
            const sssAmount = calculator.calculateSSS(basicSalary);
            const philHealthAmount = calculator.calculatePhilHealth(basicSalary);
            const pagibigAmount = 250;
            const taxAmount = calculator.calculateTax(basicSalary);
            const totalDeductions =
                sssAmount + philHealthAmount + pagibigAmount;

            // Premiums
            const { midPremium, nightPremium } = calculator.getShiftPremiumBreakdown();

            const format = (num) =>
                `₱${num.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;

            sssOutput.textContent = format(sssAmount);
            philHealthOutput.textContent = format(philHealthAmount);
            pagibigOutput.textContent = format(pagibigAmount);
            taxOutput.textContent = format(taxAmount);
            totalDeductionsOutput.textContent = format(totalDeductions);
            netSalaryOutput.textContent = format(firstCutoff + secondCutoff);
            firstCutoffOutput.textContent = format(firstCutoff);
            secondCutoffOutput.textContent = format(secondCutoff);


            // Show shift bonuses
            midBonusOutput.textContent = midPremium > 0 ? format(midPremium) : '-';
            nightBonusOutput.textContent = nightPremium > 0 ? format(nightPremium) : '-';
        } else {
            netSalaryOutput.textContent = 'Invalid input';
            midBonusOutput.textContent = '-';
            nightBonusOutput.textContent = '-';
        }
    });
});