export default function TextP() {
  return (
    <section className="rounded-lg border bg-card text-card-foreground p-4">
      <div className="prose-basic">
        <h2 className="h2">Заголовок описания</h2>
        <p className="p">
          Здесь будет описание ролика или сопроводительный текст. Мы используем
          базовые классы типографики из <code>_text.css</code>.
        </p>
        <p className="p">
          Дальше можно добавить ссылки, таймкоды, список источников и т.д.
        </p>
      </div>
    </section>
  );
}
