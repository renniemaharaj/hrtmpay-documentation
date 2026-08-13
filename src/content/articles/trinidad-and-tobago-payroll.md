# Trinidad and Tobago payroll

HrtmPay extends the core HR and payroll workflow with Trinidad and Tobago statutory payroll support for National Insurance, Pay As You Earn income tax, and Health Surcharge deductions.

> Statutory requirements can change. Payroll administrators must verify the effective legislation and approved configuration before processing a live payroll.

## Overview

The Trinidad and Tobago payroll implementation covers three statutory components:

- **National Insurance, or NIS:** Employee and employer contributions managed through dedicated salary components.
- **Pay As You Earn, or PAYE:** Employee income tax managed through a selected PAYE engine.
- **Health Surcharge, or HSG:** Employee Health Surcharge managed through a dedicated salary component.

## Before you configure payroll

Confirm the following items with the organization's payroll owner and statutory adviser:

1. The approved statutory configuration and its effective date.
2. Supported payroll frequencies and the organization's period calendar.
3. Salary components included in gross and taxable earnings.
4. Treatment of manual overrides, prior-period adjustments, employee exits, and refunds.
5. Required reports, payment references, filing deadlines, and reconciliation controls.

## Configure statutory salary components

Create a Salary Component for each statutory deduction or employer contribution. HrtmPay reads JSON configuration from the component condition field.

### NIS employee contribution

- Component name: `NIS - Employee Contribution`
- Type: Deduction
- Condition: `{"type": "nis employee"}`

### NIS employer contribution

- Component name: `NIS - Employer Contribution`
- Type: Employer Contribution
- Condition: `{"type": "nis employer"}`

### PAYE

- Component name: `Income Tax (PAYE)`
- Type: Deduction
- Condition: Include the PAYE type and an explicit engine.

Supported conditions are:

```json
{"type": "paye", "engine": "projected"}
```

```json
{"type": "paye", "engine": "cumulative_ytd"}
```

```json
{"type": "paye", "engine": "reconciled_hybrid"}
```

### Health Surcharge

- Component name: `Health Surcharge`
- Type: Deduction
- Condition: `{"type": "hsg"}`

## Add components to a salary structure

Add PAYE, employee NIS, and Health Surcharge to the Deductions table. Add employer NIS to the Employer Contributions table. Assign the submitted Salary Structure to each eligible employee using the correct effective date and payroll frequency.

HrtmPay fills a statutory amount only when the relevant component amount is missing or zero. An existing nonzero amount is preserved as a manual override. Payroll reviewers should document the reason and approval for every override.

## PAYE engines

The PAYE salary component must declare one engine. Select the engine as an organization policy and test it against approved payroll scenarios.

### Projected engine

Use the projected engine for salary structure processing, first payrolls, new employees, or employees with stable earnings. It does not depend on prior Salary Slips.

### Cumulative year-to-date engine

Use the cumulative year-to-date engine when reliable approved payroll history is available, particularly for employees with variable earnings or midyear changes. Missing, duplicated, or incorrect prior Salary Slips will affect its operation.

### Reconciled hybrid engine

Use the reconciled hybrid engine for reconciliation-focused payroll where complete prior history is available. It combines projected and year-to-date behavior, so payroll reviewers should retain the selected engine and approval evidence with the payroll record.

## Early-leaver cleanup

For an employee's approved final settlement, a reconciled hybrid component can enable cleanup:

```json
{"type": "paye", "engine": "reconciled_hybrid", "cleanup": true}
```

Cleanup may also be enabled automatically when the employee status is `left`, `resigned`, or `terminated`.

The cleanup option supports an approved final-settlement workflow. A payroll reviewer must confirm the employee's status, all prior Salary Slips, and the approved statutory treatment before submission.

## Payroll processing workflow

1. Confirm that the current statutory configuration has been approved.
2. Finalize attendance, leave, additional salary, benefits, and employee changes.
3. Generate draft Salary Slips from the Payroll Entry.
4. Review gross earnings, employee and employer NIS, the selected PAYE engine, Health Surcharge, and net pay.
5. Compare payroll totals with the prior period and investigate material variances.
6. Review and approve all manual overrides.
7. Submit Salary Slips and payroll accounting entries.
8. Reconcile the bank payment, statutory liabilities, and payroll control totals.
9. Retain payroll logs and approval evidence for audit.

## Validation and testing

Before releasing a statutory configuration, test at least:

- Weekly, fortnightly, and monthly payroll frequencies.
- Employees with bonuses, variable earnings, missing history, or midyear starts.
- Manual overrides and zero-value components.
- Resigned, terminated, and other final-settlement employees.
- PAYE behavior for all supported engines using the same employee data.

Run the HrtmPay application test suite from the bench:

```bash
bench run-tests --app hrtmpay
```

All validation and integration tests must pass before payroll configuration changes are promoted.

## Operational controls

- Treat statutory configuration as effective-dated information.
- Restrict statutory component and Salary Structure changes to authorized roles.
- Keep the Salary Slip log with the period, selected engine, and resulting amounts.
- Reconcile employee deductions and employer contributions separately.
- Do not treat software output as a substitute for statutory review.
- Update this guide whenever approved legislation or HrtmPay engine behavior changes.
