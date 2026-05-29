describe('Local QA Workspace Simulation', () => {
  it('Creates a local webpage, adds a task, and ticks it off', () => {
    cy.viewport(1280, 720);

    // 1. Programmatically inject a raw, local HTML page so we do not rely on the internet
    cy.document().then((doc) => {
      doc.write(`
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: sans-serif; padding: 40px; background: #f4f6f9; }
            .box { background: white; padding: 20px; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); max-width: 400px; }
            input[type="text"] { width: 80%; padding: 8px; margin-right: 5px; }
            .completed { text-decoration: line-through; color: #888; }
            ul { list-style: none; padding: 0; }
            li { padding: 8px 0; border-bottom: 1px solid #eee; display: flex; align-items: center; }
            input[type="checkbox"] { margin-right: 10px; transform: scale(1.2); }
          </style>
        </head>
        <body>
          <div class="box">
            <h2>Chromebook QA Practice</h2>
            <input type="text" id="new-task-input" placeholder="What needs to be done?">
            <button id="add-btn">Add</button>
            <ul id="task-list"></ul>
          </div>
          <script>
            const input = document.getElementById('new-task-input');
            const button = document.getElementById('add-btn');
            const list = document.getElementById('task-list');
            
            button.addEventListener('click', () => {
              if(!input.value.trim()) return;
              const li = document.createElement('li');
              li.innerHTML = '<input type="checkbox" class="toggle-box"> <span>' + input.value + '</span>';
              list.appendChild(li);
              
              li.querySelector('.toggle-box').addEventListener('change', (e) => {
                if(e.target.checked) li.classList.add('completed');
                else li.classList.remove('completed');
              });
              input.value = '';
            });
          </script>
        </body>
        </html>
      `);
      doc.close();
    });

    // 2. Type a task into our custom local input bar and click Add
    cy.get('#new-task-input')
      .type('Master automation on ChromeOS');
    cy.get('#add-btn')
      .click();

    // 3. Verify the item was created successfully
    cy.get('#task-list li')
      .should('have.length', 1)
      .and('contain', 'Master automation on ChromeOS');

    // 4. Click the checkbox to complete it
    cy.get('.toggle-box')
      .click();

    // 5. Verify the item now has the visual "completed" strike-through class
    cy.get('#task-list li')
      .should('have.class', 'completed');
  });
});


