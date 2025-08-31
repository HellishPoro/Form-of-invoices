export const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const sample = (arr) => arr[rand(0, arr.length - 1)];
const firstNames = ["Иван", "Мария", "Алексей", "Екатерина", "Дмитрий", "Ольга", "Павел", "Наталья", "Сергей", "Анна"];
const lastNames = ["Иванов", "Петрова", "Сидоров", "Смирнова", "Кузнецов", "Фёдоров", "Морозова", "Волкова", "Соловьёв", "Андреева"];
const makeFio = () => `${sample(lastNames)} ${sample(firstNames)} ${rand(100, 999)}`;
const makeINN = () => `${rand(1000000000, 9999999999)}`;


export const makePayments = (count = 20) =>
    Array.from({ length: count }).map((_, i) => ({
        id: i + 1,
        number: String(1000 + i),
        createdAt: new Date(2025, rand(0, 7), rand(1, 28)).toISOString().slice(0, 10),
        type: Math.random() > 0.4 ? "электронный" : "наличный",
        amount: rand(500, 30000),
        customer: `ООО "${sample(["Альфа", "Бета", "Гамма", "Дельта", "Омега"])}`.slice(0, 150),
        customerInn: makeINN(),
        contractor: `АНО "НАМИС"`.slice(0, 150),
        contractorInn: makeINN(),
        fio: makeFio(),
        payComment: "Оплата по договору №" + rand(1, 999),
        accComment: "",
}));


export const makeInvoicesFromPayments = (payments = []) =>
    payments.map((p, i) => ({
        id: i + 1,
        number: String(5000 + i),
        kind: Math.random() > 0.5 ? "обучение" : "пошлина",
        fio: p.fio,
        qualification: `КВ-${rand(10, 99)}`.slice(0, 10),
        amount: p.amount,
        customer: p.customer,
        customerInn: p.customerInn,
        contractor: p.contractor,
        contractorInn: p.contractorInn,
        purpose: `Оплата по счёту за ${sample(["обучение", "повышение квалификации", "регистрационный взнос", "госпошлина"])}`.slice(0, 500),
}));