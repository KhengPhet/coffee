<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Category;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CategoryController extends Controller
{
    // list
    public function index(){
        return Inertia::render('Admin/Categorys/Categories', [
            'categories' => Category::latest()->get(),
        ]);
    }

    // store
    public function store(Request $request){
       $validated = $request->validate([
            'name' => 'required|string|max:255',
            'status' => 'required|in:active,inactive',
        ]);

        Category::create($validated);
        return redirect()->route('categories.index')->with('success', 'Category created successfully.');
    }

    // update
    public function update(Request $request, Category $category){
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'status' => 'required|in:active,inactive',
        ]);

        $category->update($validated);
        return redirect()->route('categories.index');
    }

    // delete
    public function destroy(Category $category){
        $category->delete();
        return redirect()->route('categories.index');
    }
}
