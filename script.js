let dashboardData = {
    profitReal: 4250,
    roas: 2.8,
    ordenes: 127,
    gastoTiktok: 122.72,
    gastoMeta: 100.00,
    conversionesTiktok: 68,
    conversionesMeta: 59,
    cpa: 2.00,
    totalGastado: 222.72,
    ingresoDroppi: 227.72,
    ingresoShopify: 600.00,
    utilidadBruta: 127.72,
    gastosAdmin: {
        sueldoAdrian: 500.00,
        sueldoMatias: 500.00,
        soporte1: 0.00,
        soporte2: 0.00,
        comisiones: 0.00,
        sri: 0.00,
        shopify: 59.00
    }
};

function formatCurrency(amount) {
    const isNegative = amount < 0;
    const absAmount = Math.abs(amount);
    return (isNegative ? '-' : '') + '$' + absAmount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function updateDashboard() {
    document.getElementById('profitReal').textContent = formatCurrency(dashboardData.profitReal);
    document.getElementById('roas').textContent = dashboardData.roas.toFixed(1) + 'x';
    document.getElementById('ordenes').textContent = dashboardData.ordenes;

    document.getElementById('gastoTiktok').textContent = formatCurrency(dashboardData.gastoTiktok);
    document.getElementById('gastoMeta').textContent = formatCurrency(dashboardData.gastoMeta);
    document.getElementById('conversionesTiktok').textContent = dashboardData.conversionesTiktok + ' conversiones';
    document.getElementById('conversionesMeta').textContent = dashboardData.conversionesMeta + ' conversiones';
    document.getElementById('cpa').textContent = formatCurrency(dashboardData.cpa);
    document.getElementById('totalGastado').textContent = formatCurrency(dashboardData.totalGastado);

    document.getElementById('ingresoDroppi').textContent = formatCurrency(dashboardData.ingresoDroppi);
    document.getElementById('ingresoShopify').textContent = formatCurrency(dashboardData.ingresoShopify);
    document.getElementById('utilidadBruta').textContent = formatCurrency(dashboardData.utilidadBruta);

    const totalGastosAdmin = Object.values(dashboardData.gastosAdmin).reduce((a, b) => a + b, 0);
    document.getElementById('totalGastosAdmin').textContent = formatCurrency(totalGastosAdmin);

    const utilidadNeta = dashboardData.utilidadBruta - totalGastosAdmin;
    document.getElementById('utilidadNeta').textContent = formatCurrency(utilidadNeta);

    const totalAds = dashboardData.gastoTiktok + dashboardData.gastoMeta;
    const percentTiktok = (dashboardData.gastoTiktok / totalAds) * 100;
    const percentMeta = (dashboardData.gastoMeta / totalAds) * 100;
    
    document.querySelectorAll('.progress-fill.tiktok')[0].style.width = percentTiktok + '%';
    document.querySelectorAll('.progress-fill.facebook')[0].style.width = percentMeta + '%';

    updateLastUpdateTime();
}

function refreshData() {
    const btn = document.querySelector('.btn-refresh');
    btn.textContent = '🔄 Actualizando...';
    btn.disabled = true;

    setTimeout(() => {
        updateDashboard();
        btn.textContent = '🔄 Actualizar';
        btn.disabled = false;
        showNotification('✓ Datos actualizados correctamente');
    }, 2000);
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #10b981;
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        z-index: 1000;
        animation: slideIn 0.3s ease-out;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

function updateLastUpdateTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
    document.getElementById('lastUpdate').textContent = `Hoy a las ${timeString}`;
}

function updateCurrentDate() {
    const now = new Date();
    const monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 
                        'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    const dateString = `${monthNames[now.getMonth()]} ${now.getFullYear()}`;
    document.getElementById('currentDate').textContent = dateString;
}

document.addEventListener('DOMContentLoaded', function() {
    updateCurrentDate();
    updateDashboard();
});
