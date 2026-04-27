import { createAsyncThunk } from "@reduxjs/toolkit";
export const updateDocument = createAsyncThunk(
  "documents/updateDocument",
  async (doc) => {
    return doc;
  }
);

// Helper function to read from browser memory
const getLocalDocuments = () => {
  const docs = localStorage.getItem("mock_documents");
  return docs ? JSON.parse(docs) : []; 
};

// 1. Fetch all documents (Faking a 0.5s network delay)
export const fetchDocuments = createAsyncThunk(
  "documents/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500)); 
      return getLocalDocuments();
    } catch (err) {
      return rejectWithValue("Failed to fetch documents");
    }
  }
);

// 2. Create new document
export const createDocument = createAsyncThunk(
  "documents/create",
  async (payload, { rejectWithValue }) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      const currentDocs = getLocalDocuments();

      // Create a fake database entry with an ID and Date
      const newDoc = {
        ...payload,
        id: Date.now().toString(), // Generate a fake unique ID
        lastModified: new Date().toISOString().split("T")[0], // Today's date
        status: "Draft", // Default status
        version: "v1.0",
      };

      // Save it back to browser memory
      const updatedDocs = [newDoc, ...currentDocs];
      localStorage.setItem("mock_documents", JSON.stringify(updatedDocs));

      return newDoc;
    } catch (err) {
      return rejectWithValue("Failed to create document");
    }
  }
);

// 3. Delete document
export const deleteDocument = createAsyncThunk(
  "documents/delete",
  async (id, { rejectWithValue }) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      const currentDocs = getLocalDocuments();
      
      // Remove the item from browser memory
      const updatedDocs = currentDocs.filter((doc) => doc.id !== id);
      localStorage.setItem("mock_documents", JSON.stringify(updatedDocs));

      return id;
    } catch (err) {
      return rejectWithValue("Failed to delete document");
    }
  }
);