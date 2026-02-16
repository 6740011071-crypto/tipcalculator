document.getElementById("app").innerHTML += `
  <div class="mb-4">
    <p class="font-semibold text-gray-700 mb-2">Tip</p>
    <button onclick="setPercent(5)"
      class="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded">
      5%
    </button>

    <button onclick="calculateTip()"
      class="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded mt-3">
      Calculate
    </button>
  </div>
`;
