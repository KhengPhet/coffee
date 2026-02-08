<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;

class POSController extends Controller
{
    //
    public function index(){
        return Inertia::render('Cashier/ViewOrders/ViewOrders',[
            'products' => Product::with('category')->where('status','active')->latest()->get(),
            'categories' => Category::where('status','active')->get(),
        ]);
    }
}
