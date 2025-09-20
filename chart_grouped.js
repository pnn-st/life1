let chartInstances = {};

document.addEventListener('DOMContentLoaded', function () {
    drawGroupedChart('in_bound', 'inboundChart');
    drawGroupedChart('out_bound', 'outboundChart');
});

function drawGroupedChart(type, canvasId) {
    fetch(`chart_data_grouped.php?type=${type}`)
        .then(res => res.json())
        .then(result => {
            if (type === 'out_bound') {
                populateYearFilter(result.labels);
            }

            const ctx = document.getElementById(canvasId).getContext('2d');

            const chart = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: [...result.labels],
                    datasets: result.datasets.map(ds => ({ ...ds }))
                },
                options: {
                    responsive: true,
                    plugins: {
                        title: {
                            display: true,
                            text: type === 'in_bound' ? 'Inbound Students' : 'Outbound Students',
                            font: {
                                family: 'Prompt',
                                size: 18
                            }
                        },
                        tooltip: {
                            mode: 'index',
                            intersect: false,
                            callbacks: {
                                afterBody: function (tooltipItems) {
                                    const item = tooltipItems[0];
                                    const dataset = item.dataset;
                                    const year = item.label;

                                    if (!dataset.details || !dataset.details[year]) return;

                                    return Object.entries(dataset.details[year]).map(
                                        ([country, count]) => `${country}: ${count} คน`
                                    );
                                }
                            }
                        },
                        legend: {
                            position: 'top',
                            labels: {
                                font: {
                                    family: 'Prompt',
                                    size: 12
                                }
                            }
                        }
                    },
                    scales: {
                        x: {
                            ticks: {
                                font: {
                                    family: 'Prompt',
                                    size: 14,
                                    weight: '500'
                                }
                            }
                        },
                        y: {
                            beginAtZero: true,
                            title: {
                                display: true,
                                text: 'จำนวนนิสิต (คน)',
                                font: {
                                    family: 'Prompt',
                                    size: 14
                                }
                            },
                            ticks: {
                                stepSize: 1,
                                precision: 0,
                                font: {
                                    family: 'Prompt',
                                    size: 13
                                }
                            }
                        }
                    }
                }
            });

            chart.originalLabels = [...result.labels];
            chart.originalDatasets = result.datasets.map(ds => ({ ...ds }));
            chartInstances[canvasId] = chart;
        })
        .catch(err => console.error('Fetch error:', err));
}

function populateYearFilter(years) {
    const yearFilter = document.getElementById('yearFilter');

    yearFilter.innerHTML = '';
    const allOption = document.createElement('option');
    allOption.value = 'all';
    allOption.textContent = 'ทั้งหมด';
    yearFilter.appendChild(allOption);

    years.forEach(y => {
        const option = document.createElement('option');
        option.value = y;
        option.textContent = y;
        yearFilter.appendChild(option);
    });

    yearFilter.addEventListener('change', () => {
        const selectedYear = yearFilter.value;

        Object.keys(chartInstances).forEach(key => {
            const chart = chartInstances[key];
            const originalLabels = chart.originalLabels;
            const originalDatasets = chart.originalDatasets;

            if (selectedYear === 'all') {
                chart.data.labels = [...originalLabels];
                chart.data.datasets.forEach((ds, i) => {
                    ds.data = originalDatasets[i].data;
                });
            } else {
                const selectedYearNum = parseInt(selectedYear);
                const index = originalLabels.indexOf(selectedYearNum);

                if (index === -1) return;

                chart.data.labels = [selectedYearNum];
                chart.data.datasets.forEach((ds, i) => {
                    ds.data = [originalDatasets[i].data[index] || 0];
                });
            }

            chart.update();
        });
    });
}
