document.getElementById("app").innerHTML += `
  <div class="grid grid-cols-2 gap-4">
    <div>
      <p class="text-gray-700">Tip Total</p>
      <div id="tipTotal" class="bg-blue-50 border border-blue-200 p-3 rounded">
        0
      </div>
    </div>

    <div>
      <p class="text-gray-700">Bill Total</p>
      <div id="billTotal" class="bg-blue-50 border border-blue-200 p-3 rounded font-bold">
        0
      </div>
    </div>
  </div>
`;
