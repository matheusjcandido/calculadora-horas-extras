'use client';

import { useState } from 'react';

export default function Home() {
  const [salarioBase, setSalarioBase] = useState('');
  const [horasMes, setHorasMes] = useState('220');
  const [horasExtras50, setHorasExtras50] = useState('');
  const [horasExtras100, setHorasExtras100] = useState('');
  const [horasNoturnas, setHorasNoturnas] = useState('');
  const [resultado, setResultado] = useState<{
    valorHora: number;
    extra50: number;
    extra100: number;
    noturno: number;
    total: number;
  } | null>(null);

  const calcular = () => {
    const salario = parseFloat(salarioBase.replace(/\D/g, '')) / 100;
    const horas = parseFloat(horasMes) || 220;
    const he50 = parseFloat(horasExtras50) || 0;
    const he100 = parseFloat(horasExtras100) || 0;
    const hn = parseFloat(horasNoturnas) || 0;

    if (!salario || salario <= 0) {
      alert('Informe o salário base');
      return;
    }

    const valorHora = salario / horas;
    const extra50 = he50 * valorHora * 1.5;
    const extra100 = he100 * valorHora * 2;
    const noturno = hn * valorHora * 0.2; // Adicional noturno é 20% sobre a hora normal

    setResultado({
      valorHora,
      extra50,
      extra100,
      noturno,
      total: extra50 + extra100 + noturno,
    });
  };

  const formatMoney = (value: number) => {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  const handleSalarioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value) {
      value = (parseInt(value) / 100).toLocaleString('pt-BR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
    }
    setSalarioBase(value);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-lg mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            ⏰ Calculadora de Horas Extras
          </h1>
          <p className="text-gray-600">
            Calcule quanto você vai receber de hora extra (CLT)
          </p>
        </header>

        <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Salário Base (R$)
              </label>
              <input
                type="text"
                inputMode="numeric"
                value={salarioBase}
                onChange={handleSalarioChange}
                placeholder="0,00"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Jornada Mensal (horas)
              </label>
              <select
                value={horasMes}
                onChange={(e) => setHorasMes(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
              >
                <option value="220">220h (44h/semana)</option>
                <option value="200">200h (40h/semana)</option>
                <option value="180">180h (36h/semana)</option>
                <option value="150">150h (30h/semana - 6h/dia)</option>
              </select>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <h3 className="font-semibold text-gray-800 mb-3">Horas Extras do Mês</h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    HE 50% <span className="text-gray-400">(dias úteis)</span>
                  </label>
                  <input
                    type="number"
                    inputMode="decimal"
                    step="0.5"
                    value={horasExtras50}
                    onChange={(e) => setHorasExtras50(e.target.value)}
                    placeholder="0"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    HE 100% <span className="text-gray-400">(dom/feriado)</span>
                  </label>
                  <input
                    type="number"
                    inputMode="decimal"
                    step="0.5"
                    value={horasExtras100}
                    onChange={(e) => setHorasExtras100(e.target.value)}
                    placeholder="0"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Horas Noturnas <span className="text-gray-400">(22h às 5h)</span>
                </label>
                <input
                  type="number"
                  inputMode="decimal"
                  step="0.5"
                  value={horasNoturnas}
                  onChange={(e) => setHorasNoturnas(e.target.value)}
                  placeholder="0"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Adicional noturno: +20% sobre a hora normal
                </p>
              </div>
            </div>

            <button
              onClick={calcular}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-lg transition-colors text-lg mt-4"
            >
              Calcular
            </button>
          </div>
        </div>

        {resultado && (
          <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">📊 Resultado</h2>
            
            <div className="space-y-3">
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-600">Valor da Hora Normal</span>
                <span className="font-semibold">{formatMoney(resultado.valorHora)}</span>
              </div>

              {resultado.extra50 > 0 && (
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">HE 50% ({horasExtras50}h)</span>
                  <span className="font-semibold text-green-600">+{formatMoney(resultado.extra50)}</span>
                </div>
              )}

              {resultado.extra100 > 0 && (
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">HE 100% ({horasExtras100}h)</span>
                  <span className="font-semibold text-green-600">+{formatMoney(resultado.extra100)}</span>
                </div>
              )}

              {resultado.noturno > 0 && (
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Adicional Noturno ({horasNoturnas}h)</span>
                  <span className="font-semibold text-green-600">+{formatMoney(resultado.noturno)}</span>
                </div>
              )}

              <div className="flex justify-between py-3 bg-blue-50 rounded-lg px-3 mt-4">
                <span className="text-blue-800 font-semibold">Total a Receber</span>
                <span className="text-2xl font-bold text-blue-600">{formatMoney(resultado.total)}</span>
              </div>
            </div>
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
          <h2 className="text-lg font-bold text-gray-800 mb-3">📚 Como Funciona</h2>
          <div className="space-y-3 text-sm text-gray-600">
            <p>
              <strong>Hora Extra 50%:</strong> Paga nas primeiras 2 horas extras em dias úteis. 
              Valor = hora normal × 1,5
            </p>
            <p>
              <strong>Hora Extra 100%:</strong> Paga em domingos, feriados, ou após 2h extras no dia. 
              Valor = hora normal × 2
            </p>
            <p>
              <strong>Adicional Noturno:</strong> Trabalho entre 22h e 5h tem +20% sobre a hora normal. 
              A hora noturna vale 52min30s.
            </p>
          </div>
        </div>

        <footer className="text-center text-gray-500 text-sm">
          <p>Cálculo baseado na CLT. Consulte seu contador para casos específicos.</p>
          <p className="mt-2">
            Feito com ☕ por{' '}
            <a href="https://calculadora-mei-app.vercel.app" className="text-blue-600 hover:underline">
              Claudio Tools
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
}
