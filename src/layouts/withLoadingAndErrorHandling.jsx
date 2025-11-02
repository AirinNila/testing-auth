import React from 'react';

/**
 * Higher-Order Component (HOC) to handle loading and error states.
 * * এটি একটি কম্পোনেন্টকে নেয় এবং একটি নতুন কম্পোনেন্ট রিটার্ন করে যা:
 * 1. যদি 'loading' true হয়, তবে একটি লোডিং মেসেজ দেখায়।
 * 2. যদি 'error' থাকে, তবে একটি ত্রুটি (Error) মেসেজ দেখায়।
 * 3. অন্যথায়, মূল কম্পোনেন্টটিকে সমস্ত props সহ রেন্ডার করে।
 * * @param {React.Component} WrappedComponent - যে কম্পোনেন্টটিকে মোড়ানো হবে।
 * @param {string} [loadingMessage="Loading data..."] - লোডিং অবস্থায় দেখানোর মেসেজ।
 */
function withLoadingAndErrorHandling(WrappedComponent, loadingMessage = "Loading site content...") {
  
  // এই ফাংশনটি নতুন কম্পোনেন্টটি রিটার্ন করে
  return function WithLoadingComponent({ loading, error, ...props }) {

    // 1. Loading Check
    if (loading) {
      return (
        <div className="text-center py-10">
          {loadingMessage}
        </div>
      );
    }

    // 2. Error Check
    if (error) {
      // যদি 'error' একটি object হয়, তবে .message ব্যবহার করুন।
      const errorMessage = typeof error === 'object' && error !== null ? error.message : error;
      return (
        <div className="text-center py-10 text-red-600">
          Failed to load data: {errorMessage || 'An unknown error occurred.'}
        </div>
      );
    }

    // 3. Render Wrapped Component
    // loading এবং error হ্যান্ডেল হয়ে গেলে, বাকি props সহ মূল কম্পোনেন্টটিকে রেন্ডার করে
    return <WrappedComponent {...props} />;
  };
}

export default withLoadingAndErrorHandling;