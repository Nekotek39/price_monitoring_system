import Form from "next/form";

export default function Home() {
  return (
    <div>
      <Form action="/search">
        <input type="text" name="q" placeholder="Search for products..." />
        <button type="submit">Search</button>
      </Form>
    </div>
  );
}
