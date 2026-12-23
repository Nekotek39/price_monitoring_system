import Form from "next/form";

export default function Home() {
  return (
    <div>
      <Form action="/search" className="flex m-10 p-10 items-center justify-center">
        <input type="text" name="q" placeholder="Search for products..." className="border border-gray-300 rounded-md px-4 py-2 mr-2" /> <br />
        <button type="submit" className="bg-emerald-600 hover:bg-emerald-300 text-white py-2 px-4 rounded-md">Search</button>
      </Form>
    </div>
  );
}
