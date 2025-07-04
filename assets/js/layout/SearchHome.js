class PenitenciariaSelect {
    constructor(selectElement) {
        this.selectElement = selectElement;
        this.trigger = selectElement.querySelector('.select-trigger');
        this.dropdown = selectElement.querySelector('.select-dropdown');
        this.searchInput = selectElement.querySelector('.search-input');
        this.optionsContainer = selectElement.querySelector('.options-container');
        this.options = selectElement.querySelectorAll('.option');
        this.noResults = selectElement.querySelector('.no-results');
        this.placeholder = selectElement.querySelector('.select-placeholder');
        this.arrow = selectElement.querySelector('.select-arrow');
        this.hiddenInput = document.getElementById('penitenciariaId');
        
        this.isOpen = false;
        this.selectedOption = null;
        this.filteredOptions = Array.from(this.options);
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.setupKeyboardNavigation();
    }
    
    bindEvents() {
        // Toggle dropdown
        this.trigger.addEventListener('click', (e) => {
            e.preventDefault();
            this.toggle();
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!this.selectElement.contains(e.target)) {
                this.close();
            }
        });
        
        // Search functionality
        this.searchInput.addEventListener('input', (e) => {
            this.filterOptions(e.target.value);
        });
        
        // Option selection
        this.options.forEach(option => {
            option.addEventListener('click', (e) => {
                e.preventDefault();
                this.selectOption(option);
            });
        });
        
        // Prevent dropdown close when clicking on search input
        this.searchInput.addEventListener('click', (e) => {
            e.stopPropagation();
        });
        
        // Clear search when dropdown opens
        this.trigger.addEventListener('click', () => {
            if (!this.isOpen) {
                this.searchInput.value = '';
                this.filterOptions('');
            }
        });
    }
    
    setupKeyboardNavigation() {
        let currentIndex = -1;
        
        this.selectElement.addEventListener('keydown', (e) => {
            if (!this.isOpen && (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown')) {
                e.preventDefault();
                this.open();
                return;
            }
            
            if (!this.isOpen) return;
            
            switch (e.key) {
                case 'Escape':
                    e.preventDefault();
                    this.close();
                    this.trigger.focus();
                    break;
                    
                case 'ArrowDown':
                    e.preventDefault();
                    currentIndex = Math.min(currentIndex + 1, this.filteredOptions.length - 1);
                    this.highlightOption(currentIndex);
                    break;
                    
                case 'ArrowUp':
                    e.preventDefault();
                    currentIndex = Math.max(currentIndex - 1, 0);
                    this.highlightOption(currentIndex);
                    break;
                    
                case 'Enter':
                    e.preventDefault();
                    if (currentIndex >= 0 && this.filteredOptions[currentIndex]) {
                        this.selectOption(this.filteredOptions[currentIndex]);
                    }
                    break;
                    
                case 'Tab':
                    this.close();
                    break;
            }
        });
        
        // Focus search input when dropdown opens
        this.searchInput.addEventListener('focus', () => {
            currentIndex = -1;
            this.removeAllHighlights();
        });
    }
    
    toggle() {
        if (this.isOpen) {
            this.close();
        } else {
            this.open();
        }
    }
    
    open() {
        this.isOpen = true;
        this.dropdown.classList.add('active');
        this.trigger.classList.add('active');
        this.arrow.classList.add('rotated');
        
        // Focus search input after animation
        setTimeout(() => {
            this.searchInput.focus();
        }, 100);
        
        // Scroll selected option into view
        if (this.selectedOption) {
            this.selectedOption.scrollIntoView({ block: 'nearest' });
        }
    }
    
    close() {
        this.isOpen = false;
        this.dropdown.classList.remove('active');
        this.trigger.classList.remove('active');
        this.arrow.classList.remove('rotated');
        this.removeAllHighlights();
    }
    
    selectOption(option) {
        // Remove previous selection
        if (this.selectedOption) {
            this.selectedOption.classList.remove('selected');
        }
        
        // Set new selection
        this.selectedOption = option;
        option.classList.add('selected');
        
        // Update UI
        const optionName = option.querySelector('.option-name').textContent;
        const optionLocation = option.querySelector('.option-location').textContent;
        this.placeholder.textContent = `${optionName} - ${optionLocation}`;
        this.placeholder.classList.add('has-value');
        
        // Update hidden input
        this.hiddenInput.value = option.dataset.value;
        
        // Close dropdown
        this.close();
        
        // Trigger custom event
        this.selectElement.dispatchEvent(new CustomEvent('penitenciaria:selected', {
            detail: {
                value: option.dataset.value,
                name: optionName,
                location: optionLocation,
                estado: option.dataset.estado
            }
        }));
    }
    
    filterOptions(searchTerm) {
        const term = searchTerm.toLowerCase().trim();
        this.filteredOptions = [];
        let hasVisibleOptions = false;
        
        this.options.forEach(option => {
            const name = option.querySelector('.option-name').textContent.toLowerCase();
            const location = option.querySelector('.option-location').textContent.toLowerCase();
            const estado = option.dataset.estado.toLowerCase();
            
            const matches = name.includes(term) || 
                          location.includes(term) || 
                          estado.includes(term);
            
            if (matches) {
                option.classList.remove('hidden');
                this.filteredOptions.push(option);
                hasVisibleOptions = true;
            } else {
                option.classList.add('hidden');
            }
        });
        
        // Show/hide no results message
        if (hasVisibleOptions) {
            this.noResults.style.display = 'none';
            this.optionsContainer.style.display = 'block';
        } else {
            this.noResults.style.display = 'block';
            this.optionsContainer.style.display = 'none';
        }
    }
    
    highlightOption(index) {
        this.removeAllHighlights();
        
        if (index >= 0 && index < this.filteredOptions.length) {
            const option = this.filteredOptions[index];
            option.classList.add('highlighted');
            option.scrollIntoView({ block: 'nearest' });
        }
    }
    
    removeAllHighlights() {
        this.options.forEach(option => {
            option.classList.remove('highlighted');
        });
    }
    
    // Public methods for external use
    getValue() {
        return this.hiddenInput.value;
    }
    
    getSelectedData() {
        if (!this.selectedOption) return null;
        
        return {
            value: this.selectedOption.dataset.value,
            name: this.selectedOption.querySelector('.option-name').textContent,
            location: this.selectedOption.querySelector('.option-location').textContent,
            estado: this.selectedOption.dataset.estado
        };
    }
    
    reset() {
        if (this.selectedOption) {
            this.selectedOption.classList.remove('selected');
            this.selectedOption = null;
        }
        
        this.placeholder.textContent = 'Selecione uma penitenciária...';
        this.placeholder.classList.remove('has-value');
        this.hiddenInput.value = '';
        this.searchInput.value = '';
        this.filterOptions('');
        this.close();
    }
    
    setOptions(newOptions) {
        // Clear existing options
        this.optionsContainer.innerHTML = '';
        
        // Add new options
        newOptions.forEach(optionData => {
            const optionElement = this.createOptionElement(optionData);
            this.optionsContainer.appendChild(optionElement);
        });
        
        // Update references
        this.options = this.selectElement.querySelectorAll('.option');
        this.filteredOptions = Array.from(this.options);
        
        // Rebind events for new options
        this.options.forEach(option => {
            option.addEventListener('click', (e) => {
                e.preventDefault();
                this.selectOption(option);
            });
        });
    }
    
    createOptionElement(data) {
        const option = document.createElement('div');
        option.className = 'option';
        option.dataset.value = data.value;
        option.dataset.estado = data.estado;
        
        option.innerHTML = `
            <div class="option-content">
                <span class="option-name">${data.name}</span>
                <span class="option-location">${data.location}</span>
            </div>
        `;
        
        return option;
    }
}

// Initialize the select component
document.addEventListener('DOMContentLoaded', function() {
    const selectElement = document.getElementById('penitenciariaSelect');
    const penitenciariaSelect = new PenitenciariaSelect(selectElement);
    
    // Example of listening to selection events
    selectElement.addEventListener('penitenciaria:selected', function(e) {
        console.log('Penitenciária selecionada:', e.detail);
        
        // You can perform additional actions here
        // For example, load additional data based on selection
    });
    
    // Form submission handler
    document.querySelector('.form').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const selectedData = penitenciariaSelect.getSelectedData();
        
        if (!selectedData) {
            alert('Por favor, selecione uma penitenciária.');
            return;
        }
        
        console.log('Dados do formulário:', selectedData);
        
        // Here you would normally submit the form data to your Symfony backend
        // Example:
        // fetch('/submit-penitenciaria', {
        //     method: 'POST',
        //     headers: {
        //         'Content-Type': 'application/json',
        //     },
        //     body: JSON.stringify(selectedData)
        // });
        
        alert(`Penitenciária selecionada: ${selectedData.value}`);
    });
    
    // Make the select instance globally available for debugging
    //window.penitenciariaSelect = penitenciariaSelect;
});

// Utility functions for Symfony integration
/*window.PenitenciariaSelectUtils = {
    // Function to load options from Symfony backend
    async loadPenitenciarias(url = '/api/penitenciarias') {
        try {
            const response = await fetch(url);
            const data = await response.json();
            
            if (window.penitenciariaSelect) {
                window.penitenciariaSelect.setOptions(data);
            }
            
            return data;
        } catch (error) {
            console.error('Erro ao carregar penitenciárias:', error);
            throw error;
        }
    },
    
    // Function to submit selection to Symfony
    async submitSelection(data, url = '/api/penitenciarias/select') {
        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-Requested-With': 'XMLHttpRequest'
                },
                body: JSON.stringify(data)
            });
            
            return await response.json();
        } catch (error) {
            console.error('Erro ao enviar seleção:', error);
            throw error;
        }
    }
};*/