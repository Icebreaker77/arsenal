export interface Field {
  key: string;
  label: string;
  placeholder?: string;
  hint?: string;
  type?: 'text' | 'textarea';
}

// Поля, общие для всех рапортов. Страница может добавить свои через `extraFields` во frontmatter.
export const baseFields: Field[] = [
  {
    key: 'addressee_unit',
    label: 'Військова частина (кому адресовано)',
    placeholder: 'військової частини А0000',
    hint: 'У давальному відмінку після слова «Командиру».',
  },
  {
    key: 'addressee_rank',
    label: 'Звання командира',
    placeholder: 'полковнику',
    hint: 'У давальному відмінку.',
  },
  {
    key: 'addressee_name',
    label: 'Прізвище та ініціали командира',
    placeholder: 'Іваненку І.І.',
  },
  {
    key: 'applicant_position',
    label: 'Ваша посада',
    placeholder: 'стрільця 1 відділення 2 взводу 3 роти',
  },
  {
    key: 'applicant_rank',
    label: 'Ваше звання',
    placeholder: 'солдата',
    hint: 'У родовому відмінку: «від солдата …».',
  },
  {
    key: 'applicant_name',
    label: 'Ваші прізвище, ім’я, по батькові',
    placeholder: 'Петренка Петра Петровича',
  },
  {
    key: 'date',
    label: 'Дата',
    placeholder: '01.01.2026',
  },
];

// Стандартная шапка рапорта. В шаблоне вызывается строкой `@header`.
export const HEADER = `@right
Командиру {{addressee_unit}}
{{addressee_rank}} {{addressee_name}}
{{applicant_position}}
{{applicant_rank}} {{applicant_name}}
@center

РАПОРТ
@left
`;

// Стандартный подвал: дата і підпис.
export const FOOTER = `{{date}}                    {{applicant_name}}  ____________ (підпис)`;

export const expandTemplate = (t: string) =>
  t.replace(/^@header\s*$/m, HEADER).replace(/^@footer\s*$/m, FOOTER);
