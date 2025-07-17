<?php

namespace JUMBO\Controller\Website;

use Sensio\Bundle\FrameworkExtraBundle\Configuration\Cache;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;

/**
 * @Route(
 *      schemes         = {"http|https"}
 * )
 * @Cache(
 *      maxage          = "0",
 *      smaxage         = "0",
 *      expires         = "now",
 *      public          = false
 * )
 */
class ProductController extends AbstractWebsiteController
{
    /**
     * @Route(
     *      path          = "/products/{slug}",
     *      name          = "products",
     *      methods       = {"GET"}
     * )
     */
    public function products(Request $request)
    {
        $slug = $request->get('slug');

        $penitentiaries = [
            [
                'slug' => 'penit-valentim-alves-da-silva-app',
                'name' => 'Penit. “Valentim Alves da Silva” + APP',
                'address' => 'Rodovia Mamede Barreto',
                'number' => 'Km 36',
                'neighborhood' => '',
                'zipcode' => '17419-899',
                'city' => 'Álvaro de Carvalho',
                'phone' => '(14) 3484-9900'
            ],
            [
                'slug' => 'penit-i-rodrigo-dos-santos-freitas',
                'name' => 'Penit. I “Rodrigo dos Santos Freitas”',
                'address' => 'Rodovia de Acesso Assírio Rigotto',
                'number' => 'Km 1,5',
                'neighborhood' => '',
                'zipcode' => '16640-900',
                'city' => 'Balbinos',
                'phone' => '(14) 3583-9900'
            ],
            [
                'slug' => 'penit-bruno-luiz-airoldi-leite',
                'name' => 'Penit. “Bruno Luiz Airoldi Leite”',
                'address' => 'Rodovia Raposo Tavares',
                'number' => 'Km 634+240m',
                'neighborhood' => 'Via de acesso ao município de Caiuá Km 01',
                'zipcode' => '19450-901',
                'city' => 'Caiuá',
                'phone' => '(18) 3278-9050'
            ],
            [
                'slug' => 'penit-asp-adriano-aparecido-de-pieri',
                'name' => 'Penit. “ASP Adriano Aparecido de Pieri”',
                'address' => 'Estrada Municipal Eng.º Byron de Azevedo Nogueira',
                'number' => 'Km 09',
                'neighborhood' => 'Vicinal Dracena/Ouro Verde - Distrito de Jamaica',
                'zipcode' => '17900-900',
                'city' => 'Dracena',
                'phone' => '(18) 3839-6250'
            ],

            [
                'slug' => 'penit-aevp-cristiano-oliveira',
                'name' => 'Penit. “AEVP Cristiano Oliveira”',
                'address' => 'Estrada Vicinal Kiichiro Hatori',
                'number' => 'Km 6',
                'neighborhood' => 'Agrelo',
                'zipcode' => '17830-000',
                'city' => 'Flórida Paulista',
                'phone' => '(18) 3581-9030'
            ],
            [
                'slug' => 'penit-i-prsa-pc',
                'name' => 'Penit. I + PRSA + PC',
                'address' => 'SP-331',
                'number' => 'Km 168',
                'neighborhood' => 'Sentido Norte',
                'zipcode' => '17450-900',
                'city' => 'Gália',
                'phone' => '(14) 3274-9060'
            ],
            [
                'slug' => 'penit-ii-odete-leite-de-campos-critter-rsa',
                'name' => 'Penit. II “Odete Leite de Campos Critter” RSA',
                'address' => 'Rod. Jornalista Francisco Aguirre Proença',
                'number' => 'Km 5',
                'neighborhood' => 'Jardim Novo Ângulo',
                'zipcode' => '13185-901',
                'city' => 'Hortolândia',
                'phone' => '(19) 3282-3900'
            ],
            [
                'slug' => 'penit-orlando-brando-filinto-app',
                'name' => 'Penit. “Orlando Brando Filinto” + APP',
                'address' => 'Rodovia Municipal Dr. Jair Gilberto Campanati',
                'number' => 'Km 4',
                'neighborhood' => 'Zona Rural',
                'zipcode' => '18775-900',
                'city' => 'Iaras',
                'phone' => '(14) 3764-1240'
            ],
            [
                'slug' => 'penit-i-vereador-frederico-geometti',
                'name' => 'Penit. I “Vereador Frederico Geometti”',
                'address' => 'Estrada Municipal Manoel Caetano',
                'number' => 'Km 3',
                'neighborhood' => 'Perobal',
                'zipcode' => '16850-901',
                'city' => 'Lavínia',
                'phone' => '(18) 3698-1501'
            ],
            [
                'slug' => 'penit-compacta-joao-augustinho-panucci',
                'name' => 'Penit. Compacta “João Augustinho Panucci”',
                'address' => 'Rodovia General Euclides Figueiredo',
                'number' => 'SP 563',
                'neighborhood' => 'Km 50,7',
                'zipcode' => '19430-900',
                'city' => 'Marabá Paulista',
                'phone' => '(18) 3996-8500'
            ],
        ];

        $name = null;
        $address = null;
        $number = null;
        $neighborhood = null;
        $zipcode = null;
        $city = null;
        $phone = null;

        foreach ($penitentiaries as $key => $penitentiary) {
            if($slug == $penitentiary['slug'])
            {
                $name = $penitentiary['name'];
                $address = $penitentiary['address'];
                $number = $penitentiary['number'];
                $neighborhood = $penitentiary['neighborhood'];
                $zipcode = $penitentiary['zipcode'];
                $city = $penitentiary['city'];
                $phone = $penitentiary['phone'];
            }
        }

        $this->data['name'] = $name;
        $this->data['address'] = $address;
        $this->data['number'] = $number;
        $this->data['neighborhood'] = $neighborhood;
        $this->data['zipcode'] = $zipcode;
        $this->data['city'] = $city;
        $this->data['phone'] = $phone;

        return $this->renderJUMBO('pages/product/product.html.twig');
    }
}
