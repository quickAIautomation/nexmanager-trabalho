import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact-form.component.html',
  styleUrls: ['./contact-form.component.css']
})
export class ContactFormComponent {
  formData = {
    nome: '',
    email: '',
    telefone: '',
    empresa: '',
    mensagem: '',
    produto: ''
  };
  
  isSubmitting = false;
  submitSuccess = false;
  submitError = false;
  
  // Validação em tempo real
  fieldErrors: { [key: string]: string } = {};
  fieldTouched: { [key: string]: boolean } = {};

  produtos = [
    { value: '', label: 'Selecione um produto' },
    { value: 'quick-med', label: 'Quick Med' },
    { value: 'quick-auto', label: 'Quick AUTO' },
    { value: 'quick-beauty', label: 'Quick Beauty' },
    { value: 'outro', label: 'Outro' }
  ];

  constructor(private toastService: ToastService) {}

  // Máscara de telefone brasileiro
  formatPhone(value: string): string {
    // Remove tudo que não é dígito
    const numbers = value.replace(/\D/g, '');
    
    // Aplica máscara conforme o tamanho
    if (numbers.length <= 2) {
      return numbers.length > 0 ? `(${numbers}` : '';
    } else if (numbers.length <= 7) {
      return `(${numbers.slice(0, 2)}) ${numbers.slice(2)}`;
    } else if (numbers.length <= 10) {
      return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 6)}-${numbers.slice(6)}`;
    } else {
      return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 7)}-${numbers.slice(7, 11)}`;
    }
  }

  onPhoneInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    const formatted = this.formatPhone(input.value);
    this.formData.telefone = formatted;
    this.validateField('telefone', formatted);
  }

  // Validação em tempo real
  validateField(fieldName: string, value: any): void {
    this.fieldTouched[fieldName] = true;
    
    switch (fieldName) {
      case 'nome':
        if (!value || value.trim().length < 2) {
          this.fieldErrors['nome'] = 'Nome deve ter pelo menos 2 caracteres';
        } else {
          delete this.fieldErrors['nome'];
        }
        break;
      
      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!value) {
          this.fieldErrors['email'] = 'E-mail é obrigatório';
        } else if (!emailRegex.test(value)) {
          this.fieldErrors['email'] = 'E-mail inválido';
        } else {
          delete this.fieldErrors['email'];
        }
        break;
      
      case 'telefone':
        const phoneNumbers = value.replace(/\D/g, '');
        if (value && phoneNumbers.length < 10) {
          this.fieldErrors['telefone'] = 'Telefone deve ter pelo menos 10 dígitos';
        } else {
          delete this.fieldErrors['telefone'];
        }
        break;
      
      case 'produto':
        if (!value) {
          this.fieldErrors['produto'] = 'Selecione um produto';
        } else {
          delete this.fieldErrors['produto'];
        }
        break;
    }
  }

  onBlur(fieldName: string): void {
    this.fieldTouched[fieldName] = true;
    this.validateField(fieldName, this.formData[fieldName as keyof typeof this.formData]);
  }

  hasError(fieldName: string): boolean {
    return !!(this.fieldTouched[fieldName] && this.fieldErrors[fieldName]);
  }

  getError(fieldName: string): string {
    return this.fieldErrors[fieldName] || '';
  }

  onSubmit() {
    if (this.isSubmitting) return;
    
    // Marcar todos os campos como tocados
    Object.keys(this.formData).forEach(key => {
      this.fieldTouched[key] = true;
      this.validateField(key, this.formData[key as keyof typeof this.formData]);
    });

    // Verificar se há erros
    if (Object.keys(this.fieldErrors).length > 0) {
      this.toastService.error('Por favor, corrija os erros no formulário');
      return;
    }

    // Validar campos obrigatórios
    if (!this.formData.nome || !this.formData.email) {
      this.toastService.error('Nome e e-mail são obrigatórios');
      return;
    }
    
    this.isSubmitting = true;
    this.submitError = false;
    this.submitSuccess = false;

    // Simular envio (substituir por chamada real de API)
    setTimeout(() => {
      // Aqui você faria a chamada real para sua API
      console.log('Form data:', this.formData);
      
      // Track event
      if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('event', 'form_submit', {
          'event_category': 'engagement',
          'event_label': this.formData.produto || 'geral'
        });
      }

      this.isSubmitting = false;
      this.submitSuccess = true;
      this.toastService.success('Mensagem enviada com sucesso! Entraremos em contato em breve.');
      
      // Reset form after 3 seconds
      setTimeout(() => {
        this.formData = {
          nome: '',
          email: '',
          telefone: '',
          empresa: '',
          mensagem: '',
          produto: ''
        };
        this.fieldTouched = {};
        this.fieldErrors = {};
        this.submitSuccess = false;
      }, 3000);
    }, 1000);
  }

  openWhatsApp() {
    const message = encodeURIComponent(`Olá! Meu nome é ${this.formData.nome || 'interessado'} e gostaria de saber mais sobre ${this.formData.produto || 'as soluções Quick AI'}.`);
    window.open(`https://wa.me/5544991569003?text=${message}`, '_blank');
  }
}

