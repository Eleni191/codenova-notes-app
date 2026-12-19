<?php

namespace App\Http\Controllers\Api;
use App\Models\Note;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class NoteController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return response()->json(Note::latest()->get(), 200);

    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
    $validated=$request->validate([
        'title'=>'required|string|max:255',
        'content'=>'nullable|string',
    ]);

    $note=Note::create($validated);
    return response()->json($note, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Note $note)
    {
        return response()->json($note,200);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request,Note $note)
    {
        $validated=$request->validate([
            'title'=>'required|string|max:255',
            'content'=>'nullable|string',
        ]);
        $note->update($validated);
        return response()->json($note,200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Note $note)
    {
        $note->delete();
        return response()->json(['message'=>'Note deleted'], 200);
    }
}
