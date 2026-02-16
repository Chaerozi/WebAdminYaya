import { Upload } from "lucide-react";

<div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-gray-100">
  <div className="flex items-center gap-3">
    <div className="w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center">
      <Upload className="text-yellow-600" size={20} />
    </div>

    <div>
      <h2 className="text-lg sm:text-xl font-semibold text-gray-800">
        Upload New Media
      </h2>
      <p className="text-sm text-gray-500">
        Add new photos to your gallery.
      </p>
    </div>
  </div>
</div>
