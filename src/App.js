import React, { useState } from 'react';
import Header from './components/Header';
import CategoryFilter from './components/CategoryFilter';
import PostList from './components/PostList';
import SearchBar from './components/SearchBar';
import Pagination from './components/Pagination'; 
import postsData from './data/posts';

const App = () => {
  const [category, setCategory] = useState('All');
  const [keyword, setKeyword] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 3;  

 
  const categoryFilteredPosts =
    category === 'All'
      ? postsData
      : postsData.filter((post) => post.category === category);

  
  const filteredPosts = categoryFilteredPosts.filter((post) =>
    post.title.toLowerCase().includes(keyword.toLowerCase())
  );

 
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost);

  return (
    <div>
      <Header />
      <CategoryFilter selectedCategory={category} setCategory={(cat) => {
        setCategory(cat);
        setCurrentPage(1); 
      }} />
      <SearchBar keyword={keyword} setKeyword={(kw) => {
        setKeyword(kw);
        setCurrentPage(1); 
      }} />
      <PostList posts={currentPosts} />
      <Pagination
        postsPerPage={postsPerPage}
        totalPosts={filteredPosts.length}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
};

export default App;
