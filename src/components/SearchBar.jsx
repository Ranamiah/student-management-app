// সার্চ বক্স: নিজের কোনো state নেই, মান ও পরিবর্তনের ফাংশন props হিসেবে App থেকে আসে
function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="🔍 Search by name..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;
